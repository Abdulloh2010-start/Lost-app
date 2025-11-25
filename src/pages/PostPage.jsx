import React, { useEffect, useState, useMemo } from "react";
import { db } from "../../firebase.config";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../contexts/ToastContext";

const PostsPage = () => {
  const [posts, setPosts] = useState([]);
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // list | cards
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("desc"); // desc | asc
  const { notify } = useToast();

  // Firestore subscription
  useEffect(() => {
    const q = query(collection(db, "lostItems"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newPosts = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      if (newPosts.length > posts.length) {
        const latest = newPosts[0];
        notify(`🆕 Новый пост: ${latest.itemName || "Неизвестный предмет"}`, "success");
      }
      setPosts(newPosts);
    });
    return () => unsubscribe();
  }, [posts, notify]);

  const toggleExpand = (id) => setExpandedPostId(expandedPostId === id ? null : id);

  // Фильтрация и сортировка
  const filteredPosts = useMemo(() => {
    let result = posts.filter((post) =>
      post.itemName?.toLowerCase().includes(searchQuery.toLowerCase())
    );
    result = result.sort((a, b) => {
      const aTime = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const bTime = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return sortOrder === "asc" ? aTime - bTime : bTime - aTime;
    });
    return result;
  }, [posts, searchQuery, sortOrder]);

  return (
    <div className="max-w-6xl mx-auto mt-[100px] py-10 px-4">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Потерянные предметы</h2>

      {/* Управление */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Поиск по имени предмета..."
          className="border rounded-lg px-4 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="flex items-center gap-4">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="desc">Сначала новые</option>
            <option value="asc">Сначала старые</option>
          </select>

          <button
            className={`px-4 py-2 rounded-lg border ${viewMode === "list" ? "bg-blue-600 text-white" : ""}`}
            onClick={() => setViewMode("list")}
          >
            Список
          </button>
          <button
            className={`px-4 py-2 rounded-lg border ${viewMode === "cards" ? "bg-blue-600 text-white" : ""}`}
            onClick={() => setViewMode("cards")}
          >
            Карточки
          </button>
        </div>
      </div>

      {/* Посты */}
      {filteredPosts.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">Постов пока нет.</p>
      ) : viewMode === "list" ? (
        <div className="space-y-6">
          <AnimatePresence>
            {filteredPosts.map((post) => {
              const isExpanded = expandedPostId === post.id;
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="p-6 border rounded-2xl shadow-md bg-white hover:shadow-xl hover:scale-[1.02] transition-transform cursor-pointer"
                  onClick={() => toggleExpand(post.id)}
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{post.itemName || "Без названия"}</h3>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-2 space-y-2"
                    >
                      <p className="text-gray-600">{post.description || "Описание отсутствует"}</p>
                      <p className="text-gray-500 text-sm flex items-center">
                        📍 <span className="ml-1">{post.location || "Не указано"}</span>
                      </p>
                      <p className="text-gray-500 text-sm">
                        📝 Submitted by: {post.yourName || "Неизвестно"} — {post.emailAddress || "Нет Email"}
                      </p>
                      {post.proofUrl && (
                        <img
                          src={post.proofUrl}
                          alt={post.itemName}
                          className="mt-2 rounded-lg max-h-64 w-full object-cover"
                        />
                      )}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                layout
                whileHover={{ scale: 1.03 }}
                className="p-6 border rounded-2xl shadow-md bg-white cursor-pointer"
                onClick={() => toggleExpand(post.id)}
              >
                <h3 className="text-lg font-bold text-gray-800 mb-1">{post.itemName || "Без названия"}</h3>
                <p className="text-gray-500 text-sm mb-2">
                  📍 {post.location || "Не указано"}
                </p>
                {post.proofUrl && (
                  <img
                    src={post.proofUrl}
                    alt={post.itemName}
                    className="rounded-lg w-full h-48 object-cover mb-2"
                  />
                )}
                {expandedPostId === post.id && (
                  <p className="text-gray-600 text-sm mt-1">{post.description || "Описание отсутствует"}</p>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default PostsPage;