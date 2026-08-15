"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  Send,
  Bot,
  User,
  Sparkles,
  Search,
  ChevronDown,
  Plus,
  Trash2,
  MessageSquare,
  X,
} from "lucide-react";

export default function ChatPage() {
  const [materials, setMaterials] = useState<any[]>([]);

  const [selected, setSelected] = useState("");
  const [selectedMaterialTitle, setSelectedMaterialTitle] =
    useState("");

  const [materialSearch, setMaterialSearch] = useState("");
  const [showMaterialDropdown, setShowMaterialDropdown] =
    useState(false);

  const [messages, setMessages] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [chatHistory, setChatHistory] = useState<any[]>([]);
  const [currentChatId, setCurrentChatId] =
    useState<string | null>(null);

  const [showHistory, setShowHistory] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  // =====================================================
  // FETCH MATERIALS + CHAT HISTORY
  // =====================================================

  useEffect(() => {
    fetchMaterials();
    fetchChatHistory();
  }, []);

  const fetchMaterials = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/materials`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMaterials(res.data);
    } catch (err) {
      console.error("Failed to load materials", err);
    }
  };

  const fetchChatHistory = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/history`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setChatHistory(res.data);
    } catch (err) {
      console.error("Failed to load chat history", err);
    }
  };

  // =====================================================
  // FILTER MATERIALS
  // =====================================================

  const filteredMaterials = materials.filter((material) =>
    material.title
      ?.toLowerCase()
      .includes(materialSearch.toLowerCase())
  );

  // =====================================================
  // MATERIAL SELECT
  // =====================================================

  const handleMaterialSelect = (material: any) => {
    setSelected(material._id);
    setSelectedMaterialTitle(material.title);
    setMaterialSearch("");
    setShowMaterialDropdown(false);
  };

  const handleGeneralSelection = () => {
    setSelected("");
    setSelectedMaterialTitle("");
    setMaterialSearch("");
    setShowMaterialDropdown(false);
  };

  // =====================================================
  // CREATE NEW CHAT
  // =====================================================

  const createNewChat = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/new`,
        {
          materialId: selected || null,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const newChat = res.data;

      setCurrentChatId(newChat._id);
      setMessages([]);

      setShowHistory(false);

      await fetchChatHistory();
    } catch (err) {
      console.error("Failed to create new chat", err);
      alert("Failed to create new chat");
    }
  };

  // =====================================================
  // OPEN OLD CHAT
  // =====================================================

  const openChat = async (chatId: string) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/${chatId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const chat = res.data;

      setCurrentChatId(chat._id);
      setMessages(chat.messages || []);

      if (chat.material) {
        setSelected(chat.material._id);
        setSelectedMaterialTitle(chat.material.title);
      } else {
        setSelected("");
        setSelectedMaterialTitle("");
      }

      setShowMaterialDropdown(false);
    } catch (err) {
      console.error("Failed to open chat", err);
      alert("Failed to open chat");
    }
  };

  // =====================================================
  // DELETE CHAT
  // =====================================================

  const deleteChat = async (chatId: string) => {
    try {
      const confirmed = window.confirm(
        "Delete this chat permanently?"
      );

      if (!confirmed) return;

      const token = localStorage.getItem("token");

      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/${chatId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setChatHistory((prev) =>
        prev.filter((chat) => chat._id !== chatId)
      );

      if (currentChatId === chatId) {
        setCurrentChatId(null);
        setMessages([]);
      }
    } catch (err) {
      console.error("Failed to delete chat", err);
      alert("Failed to delete chat");
    }
  };

  // =====================================================
  // CLEAR CURRENT CHAT
  // =====================================================

  const clearCurrentChat = async () => {
    if (!currentChatId) {
      setMessages([]);
      return;
    }

    const confirmed = window.confirm(
      "Clear all messages from this chat?"
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/${currentChatId}/clear`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages([]);

      await fetchChatHistory();
    } catch (err: any) {
      console.error("Failed to clear chat", err);

      alert(
        err.response?.data?.message ||
          "Failed to clear chat"
      );
    }
  };

  // =====================================================
  // SEND MESSAGE
  // =====================================================

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const currentMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: currentMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/chat`,
        {
          materialId: selected || null,
          question: currentMessage,
          chatId: currentChatId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCurrentChatId(res.data.chatId);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.data.answer,
          source: res.data.source,
        },
      ]);

      await fetchChatHistory();
    } catch (err: any) {
      console.error(err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            err.response?.data?.message ||
            "Sorry, I couldn't generate a response.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // AUTO SCROLL
  // =====================================================

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // =====================================================
  // UI
  // =====================================================

  return (
    <ProtectedRoute>
      <main className="min-h-screen p-6">
        {/* MAIN PAGE LAYOUT */}
        <div
          className={`max-w-7xl mx-auto h-[90vh] flex gap-4 transition-all duration-300 ${
            showHistory ? "flex-row" : "flex-col"
          }`}
        >
          {/* ================================================= */}
          {/* LEFT SIDE - AI CHAT */}
          {/* ================================================= */}

          <div
            className={`flex flex-col gap-4 min-w-0 transition-all duration-300 ${
              showHistory ? "flex-1" : "w-full"
            }`}
          >
            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <div className="glass rounded-3xl p-6 relative z-50">
              <div className="flex items-center justify-between gap-4">
                {/* TITLE */}

                <div className="flex items-center gap-3 min-w-0">
                  <Sparkles className="text-cyan-400 shrink-0" />

                  <div className="min-w-0">
                    <h1 className="text-3xl font-bold truncate">
                      AI Study Assistant
                    </h1>

                    <p className="text-white/60">
                      Ask from your notes or ask any
                      educational question
                    </p>
                  </div>
                </div>

                {/* HEADER BUTTONS */}

                <div className="flex gap-2 shrink-0">
                  {/* HISTORY */}

                  <button
                    onClick={() =>
                      setShowHistory(!showHistory)
                    }
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition ${
                      showHistory
                        ? "bg-cyan-400/10 border-cyan-400/30 text-cyan-300"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <MessageSquare size={18} />

                    <span className="hidden sm:block">
                      History
                    </span>
                  </button>

                  {/* NEW CHAT */}

                  <button
                    onClick={createNewChat}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 hover:opacity-90 transition"
                  >
                    <Plus size={18} />

                    <span className="hidden sm:block">
                      New Chat
                    </span>
                  </button>

                  {/* CLEAR */}

                  <button
                    onClick={clearCurrentChat}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-red-500/20 hover:border-red-400/30 transition"
                  >
                    <Trash2 size={18} />

                    <span className="hidden sm:block">
                      Clear
                    </span>
                  </button>
                </div>
              </div>

              {/* ================================================= */}
              {/* SEARCHABLE MATERIAL SELECTOR */}
              {/* ================================================= */}

              <div className="relative z-[100] mt-5">
                <div
                  onClick={() =>
                    setShowMaterialDropdown(
                      !showMaterialDropdown
                    )
                  }
                  className="w-full rounded-2xl p-4 bg-[#1f2437] text-white border border-white/10 cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <Search className="w-5 h-5 text-white/50 shrink-0" />

                    <input
                      type="text"
                      value={
                        showMaterialDropdown
                          ? materialSearch
                          : selectedMaterialTitle
                      }
                      onChange={(e) => {
                        setMaterialSearch(
                          e.target.value
                        );

                        setShowMaterialDropdown(true);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();

                        setShowMaterialDropdown(true);
                      }}
                      placeholder="Search or select material..."
                      className="w-full bg-transparent text-white outline-none placeholder:text-white/40"
                    />
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-white/50 transition-transform shrink-0 ${
                      showMaterialDropdown
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </div>

                {/* MATERIAL DROPDOWN */}

                {showMaterialDropdown && (
                  <div className="absolute z-[200] mt-2 w-full rounded-2xl bg-[#1f2437] border border-white/10 shadow-2xl overflow-hidden">
                    <div className="max-h-64 overflow-y-auto">
                      {/* GENERAL */}

                      <button
                        type="button"
                        onClick={
                          handleGeneralSelection
                        }
                        className={`w-full text-left px-4 py-3 transition hover:bg-white/10 ${
                          selected === ""
                            ? "bg-cyan-400/10 text-cyan-300"
                            : "text-white"
                        }`}
                      >
                        Ask generally
                        {" "}
                        (no notes selected)
                      </button>

                      {/* MATERIALS */}

                      {filteredMaterials.length >
                      0 ? (
                        filteredMaterials.map(
                          (material) => (
                            <button
                              key={material._id}
                              type="button"
                              onClick={() =>
                                handleMaterialSelect(
                                  material
                                )
                              }
                              className={`w-full text-left px-4 py-3 text-white transition hover:bg-white/10 ${
                                selected ===
                                material._id
                                  ? "bg-cyan-400/10 text-cyan-300"
                                  : ""
                              }`}
                            >
                              {material.title}
                            </button>
                          )
                        )
                      ) : materialSearch.trim() ? (
                        <div className="px-4 py-4 text-white/50 text-center">
                          No materials found
                        </div>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ================================================= */}
            {/* CHAT AREA */}
            {/* ================================================= */}

            <div className="flex-1 glass rounded-3xl p-6 overflow-y-auto space-y-6 relative z-0">
              {messages.length === 0 && (
                <div className="h-full flex items-center justify-center text-center">
                  <div>
                    <Bot className="w-16 h-16 mx-auto text-cyan-400 mb-4" />

                    <h3 className="text-2xl font-bold mb-2">
                      Start chatting with StudySync AI
                    </h3>

                    <p className="text-white/60 max-w-md">
                      Ask from your uploaded notes
                      or ask any educational question
                      like Python, DBMS, OS, Networks,
                      Algorithms, etc.
                    </p>
                  </div>
                </div>
              )}

              {/* MESSAGES */}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-3 ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center shrink-0">
                      <Bot className="w-5 h-5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[75%] rounded-3xl p-5 ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-purple-500 to-cyan-500"
                        : "glass"
                    }`}
                  >
                    <div className="whitespace-pre-wrap leading-relaxed">
                      {msg.content}
                    </div>

                    {msg.source && (
                      <div className="mt-4 pt-3 border-t border-white/10 text-xs text-cyan-300">
                        Source: {msg.source}
                      </div>
                    )}
                  </div>

                  {msg.role === "user" && (
                    <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                  )}
                </div>
              ))}

              {/* LOADING */}

              {loading && (
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
                    <Bot className="w-5 h-5" />
                  </div>

                  <div className="glass rounded-3xl p-5">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />

                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.1s]" />

                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* ================================================= */}
            {/* INPUT */}
            {/* ================================================= */}

            <div className="glass rounded-3xl p-4 flex gap-4 relative z-0">
              <input
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey
                  ) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask about Python, DBMS, OS, Networks, Algorithms..."
                className="flex-1 bg-transparent outline-none text-white placeholder:text-white/40"
              />

              <button
                onClick={sendMessage}
                disabled={
                  loading || !message.trim()
                }
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* ================================================= */}
          {/* RIGHT-SIDE CHAT HISTORY */}
          {/* ================================================= */}

          {showHistory && (
            <aside className="w-[320px] shrink-0 h-full glass rounded-3xl border border-white/10 overflow-hidden flex flex-col bg-[#0b1020]">
              {/* HISTORY HEADER */}

              <div className="p-5 border-b border-white/10 flex items-center justify-between shrink-0">
                <div>
                  <h2 className="text-xl font-bold">
                    Chat History
                  </h2>

                  <p className="text-xs text-white/50 mt-1">
                    Your previous conversations
                  </p>
                </div>

                <button
                  onClick={() =>
                    setShowHistory(false)
                  }
                  className="p-2 rounded-xl hover:bg-white/10 transition"
                >
                  <X size={20} />
                </button>
              </div>

              {/* HISTORY LIST */}

              <div className="flex-1 overflow-y-auto p-4">
                {chatHistory.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-center">
                    <div className="text-white/50">
                      <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-50" />

                      <p>No previous chats yet.</p>

                      <p className="text-xs mt-2">
                        Start a conversation to see
                        it here.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {chatHistory.map((chat) => (
                      <div
                        key={chat._id}
                        className={`group flex items-center gap-2 p-3 rounded-xl transition ${
                          currentChatId === chat._id
                            ? "bg-cyan-400/10 border border-cyan-400/20"
                            : "hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        {/* OPEN CHAT */}

                        <button
                          onClick={() =>
                            openChat(chat._id)
                          }
                          className="flex-1 text-left min-w-0"
                        >
                          <div className="truncate text-sm font-medium">
                            {chat.title ||
                              "New Chat"}
                          </div>

                          {chat.material?.title && (
                            <div className="truncate text-xs text-cyan-300 mt-1">
                              {chat.material.title}
                            </div>
                          )}

                          <div className="text-[10px] text-white/40 mt-1">
                            {chat.messages?.length || 0}{" "}
                            messages
                          </div>
                        </button>

                        {/* DELETE */}

                        <button
                          onClick={() =>
                            deleteChat(chat._id)
                          }
                          className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500/20 text-red-400 transition shrink-0"
                          title="Delete chat"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}