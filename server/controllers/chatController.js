const Material = require("../models/Material");
const Chat = require("../models/Chat");
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// =====================================================
// ASK QUESTION
// =====================================================

exports.askQuestion = async (req, res) => {
  try {
    const { materialId, question, chatId } = req.body;

    if (!question || question.trim() === "") {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    // =================================================
    // GET MATERIAL
    // =================================================

    let notes = "";
    let source = "General AI Knowledge";
    let material = null;

    if (materialId) {
      material = await Material.findOne({
        _id: materialId,
        user: req.user.id,
      });

      if (!material) {
        return res.status(404).json({
          message: "Material not found",
        });
      }

      notes = material.extractedText || "";
      source = material.title;
    }

    // =================================================
    // FIND OR CREATE CHAT
    // =================================================

    let chat = null;

    if (chatId) {
      // IMPORTANT:
      // The chat MUST belong to the logged-in user.
      // This prevents messages from another user's chat
      // from ever being loaded.

      chat = await Chat.findOne({
        _id: chatId,
        user: req.user.id,
      });

      if (!chat) {
        return res.status(404).json({
          message: "Chat not found",
        });
      }
    } else {
      // No chatId means this is a completely new chat.

      chat = await Chat.create({
        user: req.user.id,
        material: materialId || null,
        title: material?.title
          ? `${material.title} Chat`
          : "General Chat",
        messages: [],
      });
    }

    // =================================================
    // GET LAST 15 MESSAGES FROM THIS CHAT ONLY
    // =================================================

    const previousMessages = chat.messages
      .slice(-15)
      .map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

    // =================================================
    // SYSTEM INSTRUCTION
    // =================================================

    const systemMessage = `
You are StudySync AI, a helpful study assistant.

You are currently inside ONE specific chat conversation.

IMPORTANT CONVERSATION RULES:

1. Remember and use the previous messages provided below.
2. The previous messages belong ONLY to this current chat.
3. Never assume information from another chat.
4. If the user asks a follow-up question, understand it using the previous conversation.
5. Maintain the topic when the user's question clearly refers to the previous discussion.
6. If the user asks something completely new, answer the new topic normally.
7. Do not mention that you have a limited conversation memory.
8. Answer educational questions clearly and in depth.

Examples:

User:
"What is arithmetic progression?"

Assistant:
"An arithmetic progression is..."

User:
"Give me two simple problems."

You should understand that "problems" refers to arithmetic progression because that was the previous topic.

Uploaded notes should be used when they contain relevant information.

If the requested concept is not covered in the uploaded notes, say:

"This concept is not covered in your uploaded notes, but here is a general explanation:"

Then provide the explanation.

Never refuse normal educational questions.
`;

    // =================================================
    // BUILD GROQ MESSAGES
    // =================================================

    const groqMessages = [
      {
        role: "system",
        content: systemMessage,
      },
    ];

    // Add ONLY this chat's previous messages
    for (const msg of previousMessages) {
      groqMessages.push({
        role: msg.role,
        content: msg.content,
      });
    }

    // =================================================
    // ADD CURRENT QUESTION WITH NOTES
    // =================================================

    const currentPrompt = `
Current question:

${question}

Uploaded Notes for this chat's selected material:

${notes.slice(0, 12000)}
`;

    groqMessages.push({
      role: "user",
      content: currentPrompt,
    });

    // =================================================
    // CALL GROQ
    // =================================================

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: groqMessages,

      temperature: 0.4,

      max_tokens: 800,
    });

    const answer =
      completion.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(500).json({
        message: "No AI response received",
      });
    }

    // =================================================
    // SAVE USER MESSAGE
    // =================================================

    chat.messages.push({
      role: "user",
      content: question,
    });

    // =================================================
    // SAVE AI MESSAGE
    // =================================================

    chat.messages.push({
      role: "assistant",
      content: answer,
      source,
    });

    // =================================================
    // CREATE CHAT TITLE FROM FIRST QUESTION
    // =================================================

    if (
      !chat.title ||
      chat.title === "New Chat" ||
      chat.title === "General Chat"
    ) {
      chat.title =
        question.length > 40
          ? question.substring(0, 40) + "..."
          : question;
    }

    // =================================================
    // SAVE CHAT
    // =================================================

    await chat.save();

    // =================================================
    // RESPONSE
    // =================================================

    res.json({
      answer,
      source,
      chatId: chat._id,
    });
  } catch (err) {
    console.error("CHAT ERROR:", err);

    res.status(500).json({
      message:
        err.message || "Failed to get AI response",
    });
  }
};

// =====================================================
// CREATE NEW CHAT
// =====================================================

exports.createChat = async (req, res) => {
  try {
    const { materialId } = req.body;

    let material = null;

    if (materialId) {
      material = await Material.findOne({
        _id: materialId,
        user: req.user.id,
      });

      if (!material) {
        return res.status(404).json({
          message: "Material not found",
        });
      }
    }

    const chat = await Chat.create({
      user: req.user.id,
      material: materialId || null,
      title: material
        ? `${material.title} Chat`
        : "New Chat",
      messages: [],
    });

    const populatedChat = await Chat.findById(chat._id)
      .populate("material", "title");

    res.json(populatedChat);
  } catch (err) {
    console.error("CREATE CHAT ERROR:", err);

    res.status(500).json({
      message:
        err.message || "Failed to create new chat",
    });
  }
};

// =====================================================
// GET CHAT HISTORY
// =====================================================

exports.getChatHistory = async (req, res) => {
  try {
    const chats = await Chat.find({
      user: req.user.id,
    })
      .populate("material", "title")
      .sort({ updatedAt: -1 });

    res.json(chats);
  } catch (err) {
    console.error("CHAT HISTORY ERROR:", err);

    res.status(500).json({
      message:
        err.message || "Failed to load chat history",
    });
  }
};

// =====================================================
// GET SINGLE CHAT
// =====================================================

exports.getChat = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("material", "title");

    if (!chat) {
      return res.status(404).json({
        message: "Chat not found",
      });
    }

    res.json(chat);
  } catch (err) {
    console.error("GET CHAT ERROR:", err);

    res.status(500).json({
      message:
        err.message || "Failed to load chat",
    });
  }
};

// =====================================================
// DELETE CHAT
// =====================================================

exports.deleteChat = async (req, res) => {
  try {
    const chat = await Chat.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!chat) {
      return res.status(404).json({
        message: "Chat not found",
      });
    }

    res.json({
      message: "Chat deleted successfully",
    });
  } catch (err) {
    console.error("DELETE CHAT ERROR:", err);

    res.status(500).json({
      message:
        err.message || "Failed to delete chat",
    });
  }
};

// =====================================================
// CLEAR CURRENT CHAT
// =====================================================

exports.clearChat = async (req, res) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!chat) {
      return res.status(404).json({
        message: "Chat not found",
      });
    }

    // Remove all messages from THIS chat only.
    chat.messages = [];

    // Keep:
    // - chat ID
    // - user
    // - selected material
    // - chat history entry

    await chat.save();

    res.json({
      message: "Chat cleared successfully",
      chatId: chat._id,
    });
  } catch (err) {
    console.error("CLEAR CHAT ERROR:", err);

    res.status(500).json({
      message:
        err.message || "Failed to clear chat",
    });
  }
};