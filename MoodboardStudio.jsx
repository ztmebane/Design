import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  Layers, Save, Plus, Bookmark, Settings, X, ExternalLink,
  Sparkles, RefreshCw, Trash2, Copy, Check, Upload,
  Palette, Search, BookOpen, GripHorizontal, Eye, EyeOff
} from 'lucide-react';

// ─── Utility functions ────────────────────────────────────────────────────────

const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);

const extractDominantColors = (imageUrl, count = 5) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const size = 80;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;
        const buckets = {};
        for (let i = 0; i < data.length; i += 4 * 4) {
          const r = Math.round(data[i] / 32) * 32;
          const g = Math.round(data[i + 1] / 32) * 32;
          const b = Math.round(data[i + 2] / 32) * 32;
          if (data[i + 3] < 128) continue;
          const key = `${r},${g},${b}`;
          buckets[key] = (buckets[key] || 0) + 1;
        }
        const sorted = Object.entries(buckets)
          .sort((a, b) => b[1] - a[1])
          .slice(0, count)
          .map(([k]) => {
            const [r, g, b] = k.split(',').map(Number);
            return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
          });
        resolve(sorted);
      } catch {
        resolve([]);
      }
    };
    img.onerror = () => resolve([]);
    img.src = imageUrl;
  });
};

// ─── Demo products fallback ───────────────────────────────────────────────────

const getDemoProducts = () => [
  { id: uid(), name: 'Organic Linen Sofa', retailer: 'Article', price: '$1,299', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', buyLink: '#', category: 'furniture' },
  { id: uid(), name: 'Wabi-Sabi Ceramic Vase', retailer: 'West Elm', price: '$45', imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&q=80', buyLink: '#', category: 'decor' },
  { id: uid(), name: 'Rattan Pendant Light', retailer: 'Wayfair', price: '$189', imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', buyLink: '#', category: 'lighting' },
  { id: uid(), name: 'Chunky Wool Throw', retailer: 'IKEA', price: '$39', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80', buyLink: '#', category: 'textile' },
  { id: uid(), name: 'Raw Oak Side Table', retailer: 'CB2', price: '$349', imageUrl: 'https://images.unsplash.com/photo-1549497538-303791108f95?w=400&q=80', buyLink: '#', category: 'furniture' },
  { id: uid(), name: 'Abstract Earth Print', retailer: 'Society6', price: '$85', imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&q=80', buyLink: '#', category: 'art' },
  { id: uid(), name: 'Lava Stone Diffuser', retailer: 'Amazon', price: '$34', imageUrl: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&q=80', buyLink: '#', category: 'decor' },
  { id: uid(), name: 'Natural Jute Rug 5×8', retailer: 'Pottery Barn', price: '$299', imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400&q=80', buyLink: '#', category: 'textile' },
  { id: uid(), name: 'Brass Arc Floor Lamp', retailer: 'West Elm', price: '$459', imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400&q=80', buyLink: '#', category: 'lighting' },
  { id: uid(), name: 'Travertine Bookend Set', retailer: 'CB2', price: '$68', imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=400&q=80', buyLink: '#', category: 'decor' },
];

// ─── Color constants ──────────────────────────────────────────────────────────

const C = {
  bgPrimary: '#111111',
  bgCanvas: '#1A1A1A',
  bgElevated: '#222222',
  accent: '#C4943D',
  accentHover: '#D4A84E',
  textPrimary: '#E8E4DF',
  textSecondary: '#999999',
  textMuted: '#666666',
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MoodboardStudio() {
  const [appState, setAppState] = useState('onboarding');
  const [vibeText, setVibeText] = useState('');
  const [vibeInput, setVibeInput] = useState('');
  const [products, setProducts] = useState([]);
  const [canvasItems, setCanvasItems] = useState([]);
  const [references, setReferences] = useState([]);
  const [boards, setBoards] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [inferredStyle, setInferredStyle] = useState('');
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showReferences, setShowReferences] = useState(false);
  const [showSavedItems, setShowSavedItems] = useState(false);
  const [showBoardManager, setShowBoardManager] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [currentBoardId, setCurrentBoardId] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [saveConfirm, setSaveConfirm] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [workspaceVisible, setWorkspaceVisible] = useState(false);
  const [draggedProduct, setDraggedProduct] = useState(null);
  const [canvasDrag, setCanvasDrag] = useState(null);
  const [resizeState, setResizeState] = useState(null);
  const [colorInput, setColorInput] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [renamingBoard, setRenamingBoard] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [boardName, setBoardName] = useState('Untitled Board');
  const [namingBoard, setNamingBoard] = useState(false);
  const [newBoardName, setNewBoardName] = useState('');
  const [savedProductConfirm, setSavedProductConfirm] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showApiKey, setShowApiKey] = useState(false);
  const [showPalette, setShowPalette] = useState(false);
  const [extractingColors, setExtractingColors] = useState(null);
  const [canvasHoveredItem, setCanvasHoveredItem] = useState(null);

  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const vibeInputRef = useRef(null);
  const debounceRef = useRef(null);
  const tooltipRef = useRef(null);

  // ─── Persistence ─────────────────────────────────────────────────────────

  useEffect(() => {
    try {
      const stored = localStorage.getItem('moodboard_studio');
      if (stored) {
        const data = JSON.parse(stored);
        if (data.boards) setBoards(data.boards);
        if (data.savedItems) setSavedItems(data.savedItems);
        if (data.apiKey) { setApiKey(data.apiKey); setApiKeyInput(data.apiKey); }
      }
    } catch {}
  }, []);

  const persistData = useCallback((updates = {}) => {
    try {
      const current = JSON.parse(localStorage.getItem('moodboard_studio') || '{}');
      localStorage.setItem('moodboard_studio', JSON.stringify({ ...current, ...updates }));
    } catch {}
  }, []);

  // Auto-save boards and savedItems whenever they change
  useEffect(() => {
    persistData({ boards, savedItems, apiKey });
  }, [boards, savedItems, apiKey, persistData]);

  // Mark unsaved on canvas/reference change
  useEffect(() => {
    if (appState === 'workspace') setHasUnsavedChanges(true);
  }, [canvasItems, references]);

  // Debounce re-search on reference change
  useEffect(() => {
    if (appState !== 'workspace' || references.length === 0) return;
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      searchProducts();
    }, 800);
    return () => clearTimeout(debounceRef.current);
  }, [references]);

  // ─── Keyboard shortcuts ───────────────────────────────────────────────────

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') {
        setActiveDrawer(null);
        setShowBoardManager(false);
        setShowSavedItems(false);
        setShowSettings(false);
        setShowPalette(false);
        setDeleteConfirm(null);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // ─── Shimmer style injection ──────────────────────────────────────────────

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes shimmer {
        0% { background-position: -400px 0; }
        100% { background-position: 400px 0; }
      }
      .shimmer {
        background: linear-gradient(90deg, #222 25%, #2a2a2a 37%, #222 63%);
        background-size: 800px 100%;
        animation: shimmer 1.4s ease infinite;
      }
      @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideInUp {
        from { transform: translateY(30px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes scaleIn {
        from { transform: scale(0.92); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      .drawer-enter { animation: slideInRight 0.3s cubic-bezier(0.22,1,0.36,1) forwards; }
      .palette-enter { animation: slideInUp 0.3s cubic-bezier(0.22,1,0.36,1) forwards; }
      .overlay-enter { animation: fadeIn 0.2s ease forwards; }
      .modal-enter { animation: scaleIn 0.25s cubic-bezier(0.22,1,0.36,1) forwards; }
      .workspace-enter { animation: fadeIn 0.5s ease forwards; }
      * { box-sizing: border-box; }
      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
      ::-webkit-scrollbar-thumb:hover { background: #444; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // ─── AI Search ───────────────────────────────────────────────────────────

  const searchProducts = useCallback(async (overrideVibe) => {
    setIsLoading(true);
    const vibe = overrideVibe || vibeText;
    const colorRefs = references.filter(r => r.type === 'color').map(r => r.value).join(', ');
    const canvasContext = canvasItems.map(i => `${i.product.name} (${i.product.category || 'decor'})`).join(', ');

    const prompt = `You are an interior design product curator. Search for real purchasable products.
Vibe/Style: "${vibe}"${colorRefs ? `\nColor palette references: ${colorRefs}` : ''}${canvasContext ? `\nItems already on the board: ${canvasContext}` : ''}${inferredStyle ? `\nEmerging style: ${inferredStyle}` : ''}

Search the web and find 8-12 real interior design products from retailers like Amazon, Wayfair, IKEA, West Elm, CB2, Pottery Barn, Article, etc.

Return ONLY valid JSON (no markdown, no explanation):
{
  "products": [
    {
      "id": "unique-id",
      "name": "Exact Product Name",
      "retailer": "Retailer Name",
      "price": "$XX.XX",
      "imageUrl": "https://actual-product-image-url.jpg",
      "buyLink": "https://retailer-product-page.com",
      "category": "furniture|lighting|decor|textile|art"
    }
  ],
  "inferredStyle": "Style Tag · Another · Third"
}`;

    try {
      const headers = {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-calls': 'true'
      };
      if (apiKey) headers['x-api-key'] = apiKey;

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          tools: [{ type: 'web_search_20250305', name: 'web_search' }],
          messages: [{ role: 'user', content: prompt }]
        })
      });
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      const text = data.content.map(b => b.type === 'text' ? b.text : '').filter(Boolean).join('\n');
      const clean = text.replace(/```json|```/g, '').trim();
      const match = clean.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('No JSON');
      const parsed = JSON.parse(match[0]);
      setProducts((parsed.products || []).map(p => ({ ...p, id: p.id || uid() })));
      if (parsed.inferredStyle) setInferredStyle(parsed.inferredStyle);
    } catch {
      setProducts(getDemoProducts());
    } finally {
      setIsLoading(false);
    }
  }, [vibeText, references, canvasItems, inferredStyle, apiKey]);

  // ─── Onboarding ───────────────────────────────────────────────────────────

  const handleVibeSubmit = useCallback(async () => {
    if (!vibeInput.trim()) return;
    const vibe = vibeInput.trim();
    setVibeText(vibe);
    setAppState('workspace');
    setTimeout(() => setWorkspaceVisible(true), 50);
    await searchProducts(vibe);
  }, [vibeInput, searchProducts]);

  // ─── Board management ─────────────────────────────────────────────────────

  const saveCurrentBoard = useCallback(() => {
    const id = currentBoardId || uid();
    const board = {
      id,
      name: boardName,
      vibeText,
      canvasItems,
      references,
      inferredStyle,
      updatedAt: new Date().toISOString(),
      thumbnail: canvasItems.slice(0, 4).map(i => i.product.imageUrl),
    };
    setBoards(prev => {
      const idx = prev.findIndex(b => b.id === id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = board;
        return next;
      }
      return [...prev, board];
    });
    setCurrentBoardId(id);
    setHasUnsavedChanges(false);
    setSaveConfirm(true);
    setTimeout(() => setSaveConfirm(false), 2000);
  }, [currentBoardId, boardName, vibeText, canvasItems, references, inferredStyle]);

  const openBoard = useCallback((board) => {
    setCurrentBoardId(board.id);
    setBoardName(board.name);
    setVibeText(board.vibeText || '');
    setCanvasItems(board.canvasItems || []);
    setReferences(board.references || []);
    setInferredStyle(board.inferredStyle || '');
    setShowBoardManager(false);
    setHasUnsavedChanges(false);
    searchProducts(board.vibeText);
  }, [searchProducts]);

  const duplicateBoard = useCallback((board) => {
    const newBoard = { ...board, id: uid(), name: board.name + ' (Copy)', updatedAt: new Date().toISOString() };
    setBoards(prev => [...prev, newBoard]);
  }, []);

  const deleteBoard = useCallback((id) => {
    setBoards(prev => prev.filter(b => b.id !== id));
    if (currentBoardId === id) setCurrentBoardId(null);
    setDeleteConfirm(null);
  }, [currentBoardId]);

  const startNewBoard = useCallback(() => {
    setNamingBoard(true);
    setNewBoardName('');
  }, []);

  const confirmNewBoard = useCallback(() => {
    const name = newBoardName.trim() || 'Untitled Board';
    setBoardName(name);
    setCurrentBoardId(null);
    setCanvasItems([]);
    setReferences([]);
    setInferredStyle('');
    setVibeText('');
    setVibeInput('');
    setProducts([]);
    setNamingBoard(false);
    setAppState('onboarding');
    setWorkspaceVisible(false);
  }, [newBoardName]);

  // ─── Canvas drag-drop from product grid ───────────────────────────────────

  const handleCanvasDrop = useCallback((e) => {
    e.preventDefault();
    if (!draggedProduct) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 80;
    const y = e.clientY - rect.top - 60;
    const item = {
      id: uid(),
      product: draggedProduct,
      x: Math.max(0, x),
      y: Math.max(0, y),
      w: 180,
      h: 180,
    };
    setCanvasItems(prev => [...prev, item]);
    setDraggedProduct(null);
  }, [draggedProduct]);

  const handleCanvasDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  // ─── Canvas item repositioning ────────────────────────────────────────────

  const handleCanvasItemMouseDown = useCallback((e, itemId) => {
    e.preventDefault();
    e.stopPropagation();
    const item = canvasItems.find(i => i.id === itemId);
    if (!item) return;
    setCanvasDrag({ id: itemId, offsetX: e.clientX - item.x, offsetY: e.clientY - item.y });
  }, [canvasItems]);

  const handleCanvasResizeMouseDown = useCallback((e, itemId) => {
    e.preventDefault();
    e.stopPropagation();
    const item = canvasItems.find(i => i.id === itemId);
    if (!item) return;
    setResizeState({ id: itemId, startX: e.clientX, startY: e.clientY, startW: item.w, startH: item.h });
  }, [canvasItems]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (canvasDrag) {
        const x = e.clientX - canvasDrag.offsetX;
        const y = e.clientY - canvasDrag.offsetY;
        setCanvasItems(prev => prev.map(i => i.id === canvasDrag.id ? { ...i, x: Math.max(0, x), y: Math.max(0, y) } : i));
      }
      if (resizeState) {
        const dw = e.clientX - resizeState.startX;
        const dh = e.clientY - resizeState.startY;
        const w = Math.max(100, resizeState.startW + dw);
        const h = Math.max(80, resizeState.startH + dh);
        setCanvasItems(prev => prev.map(i => i.id === resizeState.id ? { ...i, w, h } : i));
      }
    };
    const handleMouseUp = () => {
      setCanvasDrag(null);
      setResizeState(null);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [canvasDrag, resizeState]);

  // ─── Saved items ──────────────────────────────────────────────────────────

  const toggleSaveProduct = useCallback((product) => {
    setSavedItems(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
    setSavedProductConfirm(product.id);
    setTimeout(() => setSavedProductConfirm(null), 1500);
  }, []);

  const isProductSaved = useCallback((id) => savedItems.some(p => p.id === id), [savedItems]);

  // ─── Palette references ───────────────────────────────────────────────────

  const addColorRef = useCallback(() => {
    const val = colorInput.trim();
    if (!val) return;
    const hex = val.startsWith('#') ? val : '#' + val;
    setReferences(prev => [...prev, { id: uid(), type: 'color', value: hex }]);
    setColorInput('');
  }, [colorInput]);

  const addImageRef = useCallback(() => {
    const val = imageUrlInput.trim();
    if (!val) return;
    setReferences(prev => [...prev, { id: uid(), type: 'image', value: val }]);
    setImageUrlInput('');
  }, [imageUrlInput]);

  const removeReference = useCallback((id) => {
    setReferences(prev => prev.filter(r => r.id !== id));
  }, []);

  const handleFileUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setReferences(prev => [...prev, { id: uid(), type: 'image', value: url, fileName: file.name }]);
    e.target.value = '';
  }, []);

  const handleExtractColors = useCallback(async (ref) => {
    setExtractingColors(ref.id);
    const colors = await extractDominantColors(ref.value);
    colors.forEach(hex => {
      setReferences(prev => [...prev, { id: uid(), type: 'color', value: hex }]);
    });
    setExtractingColors(null);
  }, []);

  // ─── Tooltip helpers ──────────────────────────────────────────────────────

  const showTooltip = useCallback((e, text) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({ text, x: rect.left + rect.width / 2, y: rect.bottom + 8 });
  }, []);

  const hideTooltip = useCallback(() => setTooltip(null), []);

  // ─── Drag saved item to canvas ────────────────────────────────────────────

  const handleSavedItemDragToCanvas = useCallback((product, e) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(0, e.clientX - rect.left - 80);
    const y = Math.max(0, e.clientY - rect.top - 60);
    setCanvasItems(prev => [...prev, { id: uid(), product, x, y, w: 180, h: 180 }]);
  }, []);

  // ─── RENDER: Onboarding ───────────────────────────────────────────────────

  if (appState === 'onboarding') {
    return (
      <div
        className="fixed inset-0 flex flex-col items-center justify-center"
        style={{ background: C.bgPrimary }}
      >
        <div className="flex flex-col items-center gap-8 w-full max-w-xl px-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: C.accent }}
            >
              <Layers size={20} color="#111" />
            </div>
            <span className="text-xl font-semibold tracking-tight" style={{ color: C.textPrimary }}>
              Moodboard Studio
            </span>
          </div>

          <p className="text-center text-sm" style={{ color: C.textSecondary }}>
            Describe a vibe. Discover real products. Build your vision.
          </p>

          {/* Vibe input */}
          <div className="w-full relative">
            <textarea
              ref={vibeInputRef}
              autoFocus
              rows={3}
              value={vibeInput}
              onChange={e => setVibeInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleVibeSubmit();
                }
              }}
              placeholder="Describe a vibe, a room, a feeling…"
              className="w-full rounded-2xl resize-none text-base outline-none transition-all duration-300 px-5 py-4"
              style={{
                background: C.bgElevated,
                color: C.textPrimary,
                border: '1.5px solid #333',
                lineHeight: 1.6,
              }}
              onFocus={e => {
                e.target.style.border = `1.5px solid ${C.accent}`;
                e.target.style.boxShadow = `0 0 0 3px ${C.accent}22`;
              }}
              onBlur={e => {
                e.target.style.border = '1.5px solid #333';
                e.target.style.boxShadow = 'none';
              }}
            />
            <button
              onClick={handleVibeSubmit}
              disabled={!vibeInput.trim()}
              className="absolute bottom-3 right-3 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: vibeInput.trim() ? C.accent : '#333',
                color: vibeInput.trim() ? '#111' : C.textMuted,
                cursor: vibeInput.trim() ? 'pointer' : 'default',
              }}
            >
              <Sparkles size={14} />
              Curate
            </button>
          </div>

          {/* Example prompts */}
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              'Japandi living room with warm neutrals',
              'Coastal bedroom, linen textures',
              'Moody maximalist study',
              'Minimalist Scandinavian kitchen',
            ].map(ex => (
              <button
                key={ex}
                onClick={() => setVibeInput(ex)}
                className="px-3 py-1.5 rounded-full text-xs transition-all duration-200 hover:opacity-80"
                style={{ background: C.bgElevated, color: C.textSecondary, border: '1px solid #2a2a2a' }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ─── RENDER: Workspace ────────────────────────────────────────────────────

  const anyOverlay = showBoardManager || showSavedItems || showSettings;

  return (
    <div
      className="fixed inset-0 flex flex-col overflow-hidden workspace-enter"
      style={{ background: C.bgPrimary, opacity: workspaceVisible ? 1 : 0 }}
    >
      {/* ── Top Bar ──────────────────────────────────────────────────────── */}
      <div
        className="flex-none flex items-center px-3 gap-1 z-30 relative"
        style={{ background: C.bgPrimary, borderBottom: '1px solid #1e1e1e', height: 52 }}
      >
        {/* Left: Boards */}
        <TopBarButton
          icon={<Layers size={16} />}
          label="Boards"
          onClick={() => setShowBoardManager(true)}
          showTooltip={showTooltip}
          hideTooltip={hideTooltip}
        />

        {/* Center: Board name + style */}
        <div className="flex-1 flex flex-col items-center justify-center min-w-0 px-4">
          <span
            className="font-medium text-sm truncate max-w-xs"
            style={{ color: C.textPrimary }}
          >
            {boardName}
            {hasUnsavedChanges && (
              <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full align-middle" style={{ background: C.accent }} />
            )}
          </span>
          {inferredStyle && (
            <span className="text-xs mt-0.5 truncate max-w-xs" style={{ color: C.textMuted }}>
              {inferredStyle}
            </span>
          )}
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1">
          <TopBarButton
            icon={saveConfirm ? <Check size={16} /> : <Save size={16} />}
            label="Save Board"
            onClick={saveCurrentBoard}
            showTooltip={showTooltip}
            hideTooltip={hideTooltip}
            accent={saveConfirm}
          />
          <TopBarButton
            icon={<Plus size={16} />}
            label="New Board"
            onClick={startNewBoard}
            showTooltip={showTooltip}
            hideTooltip={hideTooltip}
          />
          <TopBarButton
            icon={<Bookmark size={16} />}
            label="Saved Items"
            onClick={() => setShowSavedItems(true)}
            showTooltip={showTooltip}
            hideTooltip={hideTooltip}
            badge={savedItems.length > 0 ? savedItems.length : null}
          />
          <TopBarButton
            icon={<Settings size={16} />}
            label="Settings"
            onClick={() => setShowSettings(true)}
            showTooltip={showTooltip}
            hideTooltip={hideTooltip}
          />
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Canvas Panel ~60% */}
        <div
          className="relative overflow-hidden flex-shrink-0"
          style={{ width: '60%', background: C.bgCanvas }}
        >
          {/* Canvas area */}
          <div
            ref={canvasRef}
            className="absolute inset-0 overflow-hidden"
            onDragOver={handleCanvasDragOver}
            onDrop={handleCanvasDrop}
            style={{ cursor: canvasDrag ? 'grabbing' : 'default' }}
          >
            {/* Grid dots pattern */}
            <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.04 }}>
              <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill={C.textSecondary} />
              </pattern>
              <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>

            {/* Empty state */}
            {canvasItems.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <GripHorizontal size={32} color={C.textMuted} />
                <p className="mt-3 text-sm" style={{ color: C.textMuted }}>
                  Drag products here to build your board
                </p>
              </div>
            )}

            {/* Canvas items */}
            {canvasItems.map(item => (
              <div
                key={item.id}
                className="absolute group"
                style={{
                  left: item.x,
                  top: item.y,
                  width: item.w,
                  height: item.h,
                  cursor: canvasDrag?.id === item.id ? 'grabbing' : 'grab',
                  userSelect: 'none',
                }}
                onMouseDown={e => handleCanvasItemMouseDown(e, item.id)}
                onMouseEnter={() => setCanvasHoveredItem(item.id)}
                onMouseLeave={() => setCanvasHoveredItem(null)}
              >
                <img
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  className="w-full h-full object-cover rounded-xl"
                  style={{
                    boxShadow: canvasHoveredItem === item.id
                      ? `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1.5px ${C.accent}55`
                      : '0 4px 16px rgba(0,0,0,0.4)',
                    transition: 'box-shadow 0.2s ease',
                  }}
                  draggable={false}
                />
                {/* Hover controls */}
                <div
                  className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-150"
                  style={{ opacity: canvasHoveredItem === item.id ? 1 : 0 }}
                >
                  {/* Remove button */}
                  <button
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center pointer-events-auto transition-transform hover:scale-110 z-10"
                    style={{ background: '#333', border: `1px solid ${C.accent}44` }}
                    onMouseDown={e => e.stopPropagation()}
                    onClick={e => {
                      e.stopPropagation();
                      setCanvasItems(prev => prev.filter(i => i.id !== item.id));
                    }}
                  >
                    <X size={11} color={C.textSecondary} />
                  </button>
                  {/* Product name tooltip */}
                  <div
                    className="absolute bottom-1 left-1 right-6 pointer-events-none"
                  >
                    <span
                      className="block text-xs px-2 py-0.5 rounded-md truncate"
                      style={{ background: 'rgba(0,0,0,0.75)', color: C.textSecondary, backdropFilter: 'blur(4px)' }}
                    >
                      {item.product.name}
                    </span>
                  </div>
                  {/* Resize handle */}
                  <div
                    className="absolute bottom-0 right-0 w-5 h-5 flex items-end justify-end cursor-se-resize pointer-events-auto rounded-br-xl"
                    onMouseDown={e => handleCanvasResizeMouseDown(e, item.id)}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" style={{ opacity: 0.6 }}>
                      <path d="M9 1L1 9M9 5L5 9M9 9L9 9" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vibe chip */}
          {vibeText && (
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs flex items-center gap-2 pointer-events-none"
              style={{ background: 'rgba(30,30,30,0.85)', color: C.textSecondary, backdropFilter: 'blur(8px)', border: '1px solid #2a2a2a' }}
            >
              <Sparkles size={10} color={C.accent} />
              {vibeText.length > 60 ? vibeText.slice(0, 57) + '…' : vibeText}
            </div>
          )}
        </div>

        {/* Product Grid Panel ~40% */}
        <div
          className="flex-1 flex flex-col overflow-hidden"
          style={{ background: C.bgPrimary, borderLeft: '1px solid #1e1e1e' }}
        >
          {/* Grid header */}
          <div
            className="flex-none flex items-center justify-between px-4 py-3"
            style={{ borderBottom: '1px solid #1e1e1e' }}
          >
            <span className="text-xs font-medium uppercase tracking-widest" style={{ color: C.textMuted }}>
              Products
            </span>
            <div className="flex items-center gap-2">
              {isLoading && (
                <RefreshCw size={13} color={C.accent} className="animate-spin" />
              )}
              <button
                onClick={() => searchProducts()}
                disabled={isLoading}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all duration-200 hover:opacity-80"
                style={{ background: C.bgElevated, color: C.textSecondary }}
              >
                <RefreshCw size={11} />
                Refresh
              </button>
            </div>
          </div>

          {/* Grid scroll */}
          <div className="flex-1 overflow-y-auto p-4">
            {isLoading ? (
              <div style={{ columns: 2, columnGap: '12px' }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="shimmer rounded-xl"
                    style={{
                      breakInside: 'avoid',
                      marginBottom: '12px',
                      height: i % 3 === 0 ? 200 : i % 3 === 1 ? 150 : 180,
                    }}
                  />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <Search size={28} color={C.textMuted} />
                <p className="text-sm" style={{ color: C.textMuted }}>No products yet</p>
              </div>
            ) : (
              <div style={{ columns: 2, columnGap: '12px' }}>
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onDragStart={() => setDraggedProduct(product)}
                    onDragEnd={() => setDraggedProduct(null)}
                    onClick={() => setActiveDrawer(product)}
                    isSaved={isProductSaved(product.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Floating Palette Button ───────────────────────────────────────── */}
      <button
        onClick={() => setShowPalette(p => !p)}
        className="fixed bottom-5 left-5 w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-200 z-20 hover:scale-105"
        style={{
          background: showPalette ? C.accent : C.bgElevated,
          color: showPalette ? '#111' : C.textSecondary,
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          border: showPalette ? 'none' : '1px solid #2a2a2a',
        }}
        onMouseEnter={e => showTooltip(e, 'Palette & References')}
        onMouseLeave={hideTooltip}
      >
        <Palette size={16} />
      </button>

      {/* ── Palette Panel ────────────────────────────────────────────────── */}
      {showPalette && (
        <div
          className="fixed bottom-20 left-5 z-30 rounded-2xl overflow-hidden palette-enter"
          style={{
            width: 320,
            background: C.bgElevated,
            boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
            border: '1px solid #2a2a2a',
          }}
        >
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ borderBottom: '1px solid #2a2a2a' }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: C.textMuted }}>
              Palette & References
            </span>
            <button onClick={() => setShowPalette(false)}>
              <X size={14} color={C.textMuted} />
            </button>
          </div>

          <div className="p-4 space-y-5 max-h-96 overflow-y-auto">
            {/* Color input */}
            <div>
              <label className="block text-xs mb-2" style={{ color: C.textSecondary }}>Add Color</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={colorInput}
                    onChange={e => setColorInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addColorRef()}
                    placeholder="#C4943D"
                    className="w-full rounded-xl px-3 py-2 text-sm outline-none"
                    style={{ background: '#2a2a2a', color: C.textPrimary, border: '1px solid #333' }}
                  />
                  {colorInput && (
                    <div
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border border-white/10"
                      style={{ background: colorInput.startsWith('#') ? colorInput : '#' + colorInput }}
                    />
                  )}
                </div>
                <button
                  onClick={addColorRef}
                  className="px-3 py-2 rounded-xl text-sm transition-all hover:opacity-80"
                  style={{ background: C.accent, color: '#111' }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Image URL input */}
            <div>
              <label className="block text-xs mb-2" style={{ color: C.textSecondary }}>Add Image URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={imageUrlInput}
                  onChange={e => setImageUrlInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addImageRef()}
                  placeholder="https://..."
                  className="flex-1 rounded-xl px-3 py-2 text-sm outline-none"
                  style={{ background: '#2a2a2a', color: C.textPrimary, border: '1px solid #333' }}
                />
                <button
                  onClick={addImageRef}
                  className="px-3 py-2 rounded-xl text-sm transition-all hover:opacity-80"
                  style={{ background: C.accent, color: '#111' }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* File upload */}
            <div>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm transition-all hover:opacity-80"
                style={{ background: '#2a2a2a', color: C.textSecondary, border: '1px dashed #333' }}
              >
                <Upload size={14} />
                Upload Image
              </button>
            </div>

            {/* References display */}
            {references.length > 0 && (
              <div>
                <label className="block text-xs mb-2" style={{ color: C.textSecondary }}>References</label>
                <div className="flex flex-wrap gap-2">
                  {references.filter(r => r.type === 'color').map(ref => (
                    <div key={ref.id} className="relative group">
                      <div
                        className="w-9 h-9 rounded-full border-2 border-white/10 cursor-pointer hover:scale-110 transition-transform"
                        style={{ background: ref.value }}
                        title={ref.value}
                      />
                      <button
                        onClick={() => removeReference(ref.id)}
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={8} color="#fff" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {references.filter(r => r.type === 'image').map(ref => (
                    <div key={ref.id} className="relative group">
                      <img
                        src={ref.value}
                        alt=""
                        className="w-16 h-16 object-cover rounded-xl"
                        style={{ border: '1.5px solid #333' }}
                      />
                      <button
                        onClick={() => removeReference(ref.id)}
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={8} color="#fff" />
                      </button>
                      <button
                        onClick={() => handleExtractColors(ref)}
                        className="absolute bottom-0 left-0 right-0 rounded-b-xl text-xs py-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1"
                        style={{ background: 'rgba(0,0,0,0.8)', color: C.accent }}
                        disabled={extractingColors === ref.id}
                      >
                        {extractingColors === ref.id ? (
                          <RefreshCw size={8} className="animate-spin" />
                        ) : (
                          <>
                            <Palette size={8} />
                            <span style={{ fontSize: 9 }}>Extract</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Product Drawer ────────────────────────────────────────────────── */}
      {activeDrawer && (
        <>
          <div
            className="fixed inset-0 z-40 overlay-enter"
            style={{ background: 'rgba(0,0,0,0.2)' }}
            onClick={() => setActiveDrawer(null)}
          />
          <div
            className="fixed right-0 top-0 bottom-0 z-50 flex flex-col drawer-enter"
            style={{
              width: 340,
              background: C.bgElevated,
              borderLeft: '1px solid #2a2a2a',
              boxShadow: '-16px 0 48px rgba(0,0,0,0.5)',
            }}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #2a2a2a' }}>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: C.textMuted }}>
                Product Detail
              </span>
              <button onClick={() => setActiveDrawer(null)}>
                <X size={16} color={C.textSecondary} />
              </button>
            </div>

            {/* Drawer content */}
            <div className="flex-1 overflow-y-auto">
              <img
                src={activeDrawer.imageUrl}
                alt={activeDrawer.name}
                className="w-full object-cover"
                style={{ height: 240 }}
                onError={e => { e.target.style.display = 'none'; }}
              />
              <div className="p-5 space-y-4">
                <div>
                  <h3 className="text-base font-semibold leading-snug" style={{ color: C.textPrimary }}>
                    {activeDrawer.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: '#2a2a2a', color: C.textSecondary }}>
                      {activeDrawer.retailer}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: C.accent }}>
                      {activeDrawer.price}
                    </span>
                  </div>
                  {activeDrawer.category && (
                    <span className="block mt-2 text-xs uppercase tracking-wider" style={{ color: C.textMuted }}>
                      {activeDrawer.category}
                    </span>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-2 pt-1">
                  <a
                    href={activeDrawer.buyLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-90"
                    style={{ background: C.accent, color: '#111' }}
                  >
                    <ExternalLink size={14} />
                    Buy Now
                  </a>
                  <button
                    onClick={() => {
                      setActiveDrawer(null);
                      searchProducts(`similar to: ${activeDrawer.name}, ${vibeText}`);
                    }}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                    style={{ background: C.bgCanvas, color: C.textSecondary, border: '1px solid #2a2a2a' }}
                  >
                    <Sparkles size={14} />
                    Find Similar
                  </button>
                  <button
                    onClick={() => {
                      toggleSaveProduct(activeDrawer);
                    }}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                    style={{
                      background: isProductSaved(activeDrawer.id) ? '#2a2a2a' : C.bgCanvas,
                      color: isProductSaved(activeDrawer.id) ? C.accent : C.textSecondary,
                      border: `1px solid ${isProductSaved(activeDrawer.id) ? C.accent + '44' : '#2a2a2a'}`,
                    }}
                  >
                    <Bookmark size={14} fill={isProductSaved(activeDrawer.id) ? C.accent : 'none'} />
                    {isProductSaved(activeDrawer.id) ? 'Saved' : 'Save Item'}
                  </button>
                  <button
                    onClick={() => {
                      if (!canvasRef.current) return;
                      const rect = canvasRef.current.getBoundingClientRect();
                      setCanvasItems(prev => [...prev, {
                        id: uid(),
                        product: activeDrawer,
                        x: Math.random() * (rect.width - 200),
                        y: Math.random() * (rect.height - 200),
                        w: 180,
                        h: 180,
                      }]);
                      setActiveDrawer(null);
                    }}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                    style={{ background: C.bgCanvas, color: C.textSecondary, border: '1px solid #2a2a2a' }}
                  >
                    <Plus size={14} />
                    Add to Board
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── Board Manager Overlay ─────────────────────────────────────────── */}
      {showBoardManager && (
        <div
          className="fixed inset-0 z-50 flex flex-col overlay-enter"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(4px)' }}
        >
          <div
            className="flex-none flex items-center justify-between px-6 py-4"
            style={{ borderBottom: '1px solid #1e1e1e' }}
          >
            <div className="flex items-center gap-3">
              <Layers size={18} color={C.accent} />
              <span className="text-base font-semibold" style={{ color: C.textPrimary }}>Boards</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: C.bgElevated, color: C.textMuted }}>
                {boards.length}
              </span>
            </div>
            <button onClick={() => setShowBoardManager(false)}>
              <X size={18} color={C.textSecondary} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {boards.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <BookOpen size={32} color={C.textMuted} />
                <p className="text-sm" style={{ color: C.textMuted }}>No saved boards yet</p>
                <button
                  onClick={() => { setShowBoardManager(false); saveCurrentBoard(); }}
                  className="px-4 py-2 rounded-xl text-sm transition-all hover:opacity-80"
                  style={{ background: C.accent, color: '#111' }}
                >
                  Save Current Board
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
                {boards.map(board => (
                  <div
                    key={board.id}
                    className="rounded-2xl overflow-hidden modal-enter"
                    style={{ background: C.bgElevated, border: board.id === currentBoardId ? `1.5px solid ${C.accent}` : '1px solid #2a2a2a' }}
                  >
                    {/* Thumbnail grid */}
                    <div className="grid grid-cols-2 gap-0.5 h-36 bg-black/20">
                      {(board.thumbnail || []).slice(0, 4).map((url, idx) => (
                        <img
                          key={idx}
                          src={url}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={e => { e.target.style.background = '#2a2a2a'; e.target.src = ''; }}
                        />
                      ))}
                      {(board.thumbnail || []).length === 0 && (
                        <div className="col-span-2 row-span-2 flex items-center justify-center" style={{ background: C.bgCanvas }}>
                          <Layers size={24} color={C.textMuted} />
                        </div>
                      )}
                    </div>

                    <div className="p-3 space-y-2">
                      {/* Board name */}
                      {renamingBoard === board.id ? (
                        <input
                          autoFocus
                          value={renameValue}
                          onChange={e => setRenameValue(e.target.value)}
                          onBlur={() => {
                            setBoards(prev => prev.map(b => b.id === board.id ? { ...b, name: renameValue || b.name } : b));
                            setRenamingBoard(null);
                          }}
                          onKeyDown={e => {
                            if (e.key === 'Enter') {
                              setBoards(prev => prev.map(b => b.id === board.id ? { ...b, name: renameValue || b.name } : b));
                              setRenamingBoard(null);
                            }
                            if (e.key === 'Escape') setRenamingBoard(null);
                          }}
                          className="w-full rounded-lg px-2 py-1 text-sm outline-none"
                          style={{ background: '#2a2a2a', color: C.textPrimary, border: `1px solid ${C.accent}` }}
                        />
                      ) : (
                        <p className="text-sm font-medium truncate" style={{ color: C.textPrimary }}>
                          {board.name}
                        </p>
                      )}
                      <p className="text-xs" style={{ color: C.textMuted }}>
                        {new Date(board.updatedAt).toLocaleDateString()}
                      </p>

                      {/* Actions */}
                      <div className="flex items-center gap-1 pt-1">
                        <button
                          onClick={() => openBoard(board)}
                          className="flex-1 py-1.5 rounded-lg text-xs text-center transition-all hover:opacity-80"
                          style={{ background: C.accent, color: '#111' }}
                        >
                          Open
                        </button>
                        <button
                          onClick={() => { setRenamingBoard(board.id); setRenameValue(board.name); }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
                          style={{ background: '#2a2a2a', color: C.textSecondary }}
                          title="Rename"
                        >
                          <BookOpen size={11} />
                        </button>
                        <button
                          onClick={() => duplicateBoard(board)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
                          style={{ background: '#2a2a2a', color: C.textSecondary }}
                          title="Duplicate"
                        >
                          <Copy size={11} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(board.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
                          style={{ background: '#2a2a2a', color: '#c0392b' }}
                          title="Delete"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ──────────────────────────────────────────── */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overlay-enter"
          style={{ background: 'rgba(0,0,0,0.6)' }}
        >
          <div
            className="rounded-2xl p-6 max-w-xs w-full mx-4 modal-enter"
            style={{ background: C.bgElevated, border: '1px solid #2a2a2a' }}
          >
            <h3 className="text-base font-semibold mb-2" style={{ color: C.textPrimary }}>Delete Board?</h3>
            <p className="text-sm mb-5" style={{ color: C.textSecondary }}>This cannot be undone.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2 rounded-xl text-sm transition-all hover:opacity-80"
                style={{ background: '#2a2a2a', color: C.textSecondary }}
              >
                Cancel
              </button>
              <button
                onClick={() => deleteBoard(deleteConfirm)}
                className="flex-1 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                style={{ background: '#c0392b', color: '#fff' }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Saved Items Overlay ───────────────────────────────────────────── */}
      {showSavedItems && (
        <div
          className="fixed inset-0 z-50 flex flex-col overlay-enter"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(4px)' }}
        >
          <div
            className="flex-none flex items-center justify-between px-6 py-4"
            style={{ borderBottom: '1px solid #1e1e1e' }}
          >
            <div className="flex items-center gap-3">
              <Bookmark size={18} color={C.accent} />
              <span className="text-base font-semibold" style={{ color: C.textPrimary }}>Saved Items</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: C.bgElevated, color: C.textMuted }}>
                {savedItems.length}
              </span>
            </div>
            <button onClick={() => setShowSavedItems(false)}>
              <X size={18} color={C.textSecondary} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {savedItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <Bookmark size={32} color={C.textMuted} />
                <p className="text-sm" style={{ color: C.textMuted }}>No saved items yet</p>
              </div>
            ) : (
              <div
                className="max-w-4xl mx-auto"
                style={{ columns: 4, columnGap: '12px' }}
              >
                {savedItems.map(product => (
                  <div
                    key={product.id}
                    className="group cursor-grab active:cursor-grabbing"
                    style={{ breakInside: 'avoid', marginBottom: '12px' }}
                    draggable
                    onDragStart={() => setDraggedProduct(product)}
                    onDragEnd={() => setDraggedProduct(null)}
                  >
                    <div
                      className="rounded-xl overflow-hidden relative"
                      style={{ background: C.bgElevated, border: '1px solid #2a2a2a' }}
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        style={{ aspectRatio: 'auto' }}
                      />
                      <div className="p-2">
                        <p className="text-xs font-medium truncate" style={{ color: C.textPrimary }}>{product.name}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs" style={{ color: C.textMuted }}>{product.retailer}</span>
                          <span className="text-xs font-semibold" style={{ color: C.accent }}>{product.price}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setSavedItems(prev => prev.filter(p => p.id !== product.id))}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={10} color="#fff" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {savedItems.length > 0 && (
            <div
              className="flex-none px-6 py-3"
              style={{ borderTop: '1px solid #1e1e1e' }}
            >
              <p className="text-xs text-center" style={{ color: C.textMuted }}>
                Drag items to add them to your board
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── Settings Modal ────────────────────────────────────────────────── */}
      {showSettings && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overlay-enter"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={e => { if (e.target === e.currentTarget) setShowSettings(false); }}
        >
          <div
            className="rounded-2xl p-6 w-full max-w-md mx-4 modal-enter"
            style={{ background: C.bgElevated, border: '1px solid #2a2a2a', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Settings size={16} color={C.accent} />
                <span className="text-base font-semibold" style={{ color: C.textPrimary }}>Settings</span>
              </div>
              <button onClick={() => setShowSettings(false)}>
                <X size={16} color={C.textSecondary} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: C.textSecondary }}>
                  Anthropic API Key
                </label>
                <p className="text-xs mb-3" style={{ color: C.textMuted }}>
                  Required for AI product search. Without a key, demo products will be shown.
                </p>
                <div className="relative">
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    value={apiKeyInput}
                    onChange={e => setApiKeyInput(e.target.value)}
                    placeholder="sk-ant-..."
                    className="w-full rounded-xl px-4 py-3 text-sm pr-10 outline-none"
                    style={{
                      background: '#2a2a2a',
                      color: C.textPrimary,
                      border: '1px solid #333',
                      fontFamily: 'monospace',
                    }}
                  />
                  <button
                    onClick={() => setShowApiKey(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    {showApiKey ? <EyeOff size={14} color={C.textMuted} /> : <Eye size={14} color={C.textMuted} />}
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  setApiKey(apiKeyInput);
                  persistData({ apiKey: apiKeyInput });
                  setShowSettings(false);
                }}
                className="w-full py-3 rounded-xl text-sm font-medium transition-all hover:opacity-90"
                style={{ background: C.accent, color: '#111' }}
              >
                Save Settings
              </button>

              {apiKey && (
                <button
                  onClick={() => { setApiKey(''); setApiKeyInput(''); persistData({ apiKey: '' }); }}
                  className="w-full py-2 rounded-xl text-xs transition-all hover:opacity-80"
                  style={{ background: 'transparent', color: C.textMuted, border: '1px solid #2a2a2a' }}
                >
                  Clear API Key
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── New Board Naming Modal ────────────────────────────────────────── */}
      {namingBoard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overlay-enter"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
        >
          <div
            className="rounded-2xl p-6 w-full max-w-sm mx-4 modal-enter"
            style={{ background: C.bgElevated, border: '1px solid #2a2a2a', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}
          >
            <h3 className="text-base font-semibold mb-4" style={{ color: C.textPrimary }}>New Board</h3>
            <input
              autoFocus
              type="text"
              value={newBoardName}
              onChange={e => setNewBoardName(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') confirmNewBoard();
                if (e.key === 'Escape') setNamingBoard(false);
              }}
              placeholder="Board name..."
              className="w-full rounded-xl px-4 py-3 text-sm outline-none mb-4"
              style={{ background: '#2a2a2a', color: C.textPrimary, border: `1px solid ${C.accent}` }}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setNamingBoard(false)}
                className="flex-1 py-2.5 rounded-xl text-sm transition-all hover:opacity-80"
                style={{ background: '#2a2a2a', color: C.textSecondary }}
              >
                Cancel
              </button>
              <button
                onClick={confirmNewBoard}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                style={{ background: C.accent, color: '#111' }}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Tooltip ───────────────────────────────────────────────────────── */}
      {tooltip && (
        <div
          className="fixed z-[100] pointer-events-none px-2.5 py-1 rounded-lg text-xs"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translateX(-50%)',
            background: C.bgElevated,
            color: C.textSecondary,
            border: '1px solid #2a2a2a',
            boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
            whiteSpace: 'nowrap',
          }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function TopBarButton({ icon, label, onClick, showTooltip, hideTooltip, accent, badge }) {
  return (
    <button
      onClick={onClick}
      onMouseEnter={e => showTooltip(e, label)}
      onMouseLeave={hideTooltip}
      className="relative w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 hover:opacity-80"
      style={{
        background: accent ? '#C4943D22' : 'transparent',
        color: accent ? '#C4943D' : '#999999',
      }}
    >
      {icon}
      {badge != null && (
        <span
          className="absolute -top-0.5 -right-0.5 min-w-[14px] h-3.5 px-0.5 rounded-full flex items-center justify-center text-[9px] font-bold"
          style={{ background: '#C4943D', color: '#111' }}
        >
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  );
}

function ProductCard({ product, onDragStart, onDragEnd, onClick, isSaved }) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      className="group cursor-pointer"
      style={{ breakInside: 'avoid', marginBottom: '12px' }}
    >
      <div
        className="rounded-xl overflow-hidden transition-all duration-300"
        style={{
          background: '#222222',
          border: '1px solid #2a2a2a',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.02)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.4)';
          e.currentTarget.style.borderColor = '#333';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.borderColor = '#2a2a2a';
        }}
      >
        <div className="overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ display: 'block' }}
            onError={e => {
              e.target.style.display = 'none';
              e.target.parentElement.style.height = '120px';
              e.target.parentElement.style.background = '#2a2a2a';
            }}
          />
        </div>
        <div className="px-2.5 py-2">
          <p
            className="text-xs font-medium truncate leading-snug"
            style={{ color: '#E8E4DF' }}
          >
            {product.name}
          </p>
          <div className="flex items-center justify-between mt-1 gap-1">
            <span
              className="text-xs truncate"
              style={{ color: '#666666' }}
            >
              {product.retailer}
            </span>
            <span
              className="text-xs font-semibold flex-shrink-0"
              style={{ color: '#C4943D' }}
            >
              {product.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
