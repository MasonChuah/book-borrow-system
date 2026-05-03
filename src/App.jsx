import React, { useState } from 'react';

const INITIAL_BOOKS = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    availability: 5,
    isBorrowed: false,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDG6NRVSzWzUVvdcTwmwhpTVgpeKluuTbMF89pstN5RSirA6SkLyEV5WmjHx7prTZYB9ISqzz0qVLilmDQoUs05C5ofA8auGH7qkRlj9TpBJiyfZvtXOVRYtqo7et_cwlcwWRoE8SDmNmLockDxn_yTHAMmSdwUWIDhDLoDPuGoy-Oj3Pg-ruUSKGv2zEXy3yhEJDnccK1fePAqv63UMF9Guu4wKfZblS1QizhUGcw5ToGyUTMCcgPNhVXcypzKhxqa_xEF84AyRI"
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Computer Sci",
    availability: 0,
    isBorrowed: false,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfk4oSxmqMKlpkGjzbnQBtqBEMGlghEp5FR8itWVrDmv-xw1EbAvoNGwy2W2ThxyZNa-V3cN4gIbCUsTnmgHCQzlTj4Rkcqih5DWKZ_uzCXHSQN4TXQ-pyqTmDt41mXCHXor3t9jmicRNUV7NldabDME31vjfwxffqhuLmvgvLAmf8FpJ9C0FrXreRurd0og3M-sOV0SjOEK9aje4thGv1jNhCwJSbOb5-0Xq2-BdUkGpewAl3R7meEWxrTwvDN9HbWkN0JJFlzWc",
    grayscale: true
  },
  {
    id: 3,
    title: "Design of Everyday Things",
    author: "Don Norman",
    category: "Design",
    availability: 3,
    isBorrowed: false,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFy6JQzzBuXb0XqtrJGP4BP9qLHoG8EKqbUzvABVrzRAoyyIfLQbOOPdu0murH-V8Ep0MtLK5wUknoUpYhiaB_2vPo4ZX7YiX8wzVapwKf3y5Lt5ckF7GeYLBn5vuM3P9_V_KE22E-_bP2i4CTJbBPh5GjWeYnu6P1W7-9ZVD4uyu3O0aebc4jaScD9hFjZCmtgIpbAUwALreaq7OJr7WzySGTFuNmAYgr8b9pFvsdNkiUZQixFiAXTm1HzAitCKhEPdbOxD-OGaA"
  },
  {
    id: 4,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "Psychology",
    availability: 2,
    isBorrowed: false,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxoJb_zrqO7JyOpOIJCpRIrOUrOyEM4hA-u7AKJPchYhtNhwnFQWtbkv3ntZXHpwsWsHNCKHN3S0NS0EPUrtaSjzJSJtyYm5JYj8f3v9Bxg1lCqGc7au4KkxrIqAUtrmu7HRZ4UR3MkBWEb6lchueA3qsXy298CaRuN8uII2T3RQ-IR03Zq4pzLa6WhqqmGqdfmlVk-s46qA2jSgKEpRbDkXUmJbRBDcxG7LORCwpT3AeIbB0UdQXNDdQVYOTz3u9us1WE6mB6A_Q"
  },
  {
    id: 5,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    category: "Computer Sci",
    availability: 4,
    isBorrowed: false,
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "History",
    availability: 7,
    isBorrowed: false,
    imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead27d8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 7,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    availability: 0,
    isBorrowed: false,
    imageUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400",
    grayscale: true
  },
  {
    id: 8,
    title: "Dune",
    author: "Frank Herbert",
    category: "Fiction",
    availability: 12,
    isBorrowed: false,
    imageUrl: "https://images.unsplash.com/photo-1614214436555-d41c888c3dfb?auto=format&fit=crop&q=80&w=400"
  }
];

const BORROW_LIMIT = 3;

function App() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [searchQuery, setSearchQuery] = useState("");

  // Derived state for current loans
  const borrowedCount = books.filter(book => book.isBorrowed).length;
  const isLimitReached = borrowedCount >= BORROW_LIMIT;

  const handleBorrow = (bookId) => {
    if (borrowedCount >= BORROW_LIMIT) return;

    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === bookId && book.availability > 0 && !book.isBorrowed
          ? { ...book, availability: book.availability - 1, isBorrowed: true }
          : book
      )
    );
  };

  const handleReturn = (bookId) => {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === bookId && book.isBorrowed
          ? { ...book, availability: book.availability + 1, isBorrowed: false }
          : book
      )
    );
  };

  // Filter books based on search query
  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 md:pb-0">
      {/* TopAppBar */}
      <header className="bg-white dark:bg-slate-950 docked full-width top-0 border-b border-slate-200 dark:border-slate-800 flat no shadows sticky z-50 transition-colors duration-200 ease-in-out">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-sm">
            <span className="material-symbols-outlined text-slate-900 dark:text-slate-50 text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-serif text-2xl font-semibold Newsreader">Campus Library Dashboard</span>
          </div>
          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-md">
            <a className="text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-slate-50 pb-1 font-label-md text-label-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-200 ease-in-out" href="#">Catalog</a>
            <a className="text-slate-500 dark:text-slate-400 pb-1 font-label-md text-label-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-200 ease-in-out" href="#">My Books</a>
            <a className="text-slate-500 dark:text-slate-400 pb-1 font-label-md text-label-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-200 ease-in-out" href="#">Saved</a>
            <a className="text-slate-500 dark:text-slate-400 pb-1 font-label-md text-label-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors duration-200 ease-in-out" href="#">Account</a>
          </nav>
          <div className="w-10 h-10 rounded-full bg-surface-variant overflow-hidden border border-outline-variant flex-shrink-0">
            <img alt="University Crest" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5CADtwadPW8b0MSYBfFjIPYe8af02ezcEdQaWLoCzo378mJU-O9fz27ENeA3KmWxqwjnAvWSXAPLzY_zLViHu_gROMoQgSZnHTE98m1jR8OJPEKg76Pt3V8P2lYkTib08FKYWFis1_anYNeQ7_CfyiLLG9opmdirWqJxzZS9r_Emdwp0QAe2kK8-AoXxs0ky2Urw0iZa62WOXZi7s5RawLMPRgcZzzvRDgRapoPUPiK4l6Hw94_l_4Q6PYi1Rn0bYrgk2oEuxo1Y" />
          </div>
        </div>
      </header>

      <main className="max-w-container-max mx-auto px-gutter py-lg md:py-xl">
        {/* Limit Reached Banner */}
        {isLimitReached && (
          <section className="bg-error-container border border-error/20 rounded-lg p-md mb-lg flex items-start gap-md shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)] transition-all animate-in fade-in slide-in-from-top-2 duration-300">
            <span className="material-symbols-outlined text-error text-[24px] mt-[2px]" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
            <div className="flex-1">
              <h2 className="font-h3 text-h3 text-on-error-container mb-xs">Borrow limit reached (Max 3)</h2>
              <p className="font-body-md text-body-md text-on-error-container/80">You have reached the maximum allowed concurrent loans. Please return a book first before borrowing new titles. Access your current loans in 'My Books'.</p>
            </div>
          </section>
        )}

        {/* Catalog Header with Status Summary */}
        <div className="mb-lg flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div>
            <h1 className="font-h1 text-h1 text-on-surface mb-xs">Available Collection</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Browse our curated selection of academic texts and core literature.</p>
            
            {/* Status Summary */}
            <div className={`mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${isLimitReached ? 'bg-error-container/50 border-error/30' : 'bg-surface-container-low border-outline-variant/50'}`}>
              <span className={`material-symbols-outlined text-[18px] ${isLimitReached ? 'text-error' : 'text-primary'}`}>book</span>
              <span className={`font-label-md text-sm ${isLimitReached ? 'text-on-error-container' : 'text-on-surface'}`}>
                Current Loans: <span className="font-bold">{borrowedCount} / 3</span>
              </span>
            </div>
          </div>
          
          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">search</span>
            <input 
              className="w-full bg-surface border border-outline-variant rounded-DEFAULT py-sm pl-10 pr-sm font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-shadow" 
              placeholder="Search catalog..." 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Book Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => {
              const isOutOfStock = book.availability === 0 && !book.isBorrowed;
              const isDisabled = isLimitReached || isOutOfStock;

              return (
                <article key={book.id} className={`bg-surface border ${book.isBorrowed ? 'border-primary shadow-sm' : 'border-outline-variant'} rounded-lg p-sm flex flex-col gap-sm shadow-[0_4px_12px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.08)] transition-all bg-white`}>
                  <div className="aspect-[2/3] w-full bg-surface-container-low rounded-DEFAULT overflow-hidden relative">
                    <img alt={book.title} className={`w-full h-full object-cover ${book.grayscale || isOutOfStock ? 'grayscale opacity-70' : ''}`} src={book.imageUrl} />
                    <div className="absolute top-sm right-sm bg-surface/90 backdrop-blur-sm border border-outline-variant px-xs py-[2px] rounded-DEFAULT">
                      <span className="font-caption text-caption text-on-surface">{book.category}</span>
                    </div>
                    {book.isBorrowed && (
                       <div className="absolute top-sm left-sm bg-primary/90 backdrop-blur-sm text-on-primary border border-primary px-2 py-1 rounded-DEFAULT shadow-sm flex items-center gap-1">
                          <span className="material-symbols-outlined text-[12px]">bookmark_added</span>
                          <span className="font-label-md text-[11px]">Borrowed</span>
                       </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col flex-1 mt-xs">
                    <h3 className="font-label-md text-label-md text-on-surface line-clamp-1 mb-[2px]">{book.title}</h3>
                    <p className="font-caption text-caption text-on-surface-variant mb-md">{book.author}</p>
                    
                    <div className="mt-auto pt-sm border-t border-outline-variant/30 flex justify-between items-center">
                      {book.availability === 0 ? (
                        <span className="font-caption text-caption text-error flex items-center gap-[4px]">
                          <span className="material-symbols-outlined text-[14px]">warning</span> 0 copies
                        </span>
                      ) : (
                        <span className="font-caption text-caption text-on-surface-variant flex items-center gap-[4px]">
                          <span className="material-symbols-outlined text-[14px]">check_circle</span> {book.availability} copies
                        </span>
                      )}

                      {book.isBorrowed ? (
                        <button onClick={() => handleReturn(book.id)} className="bg-transparent border border-outline text-on-surface-variant rounded-DEFAULT px-3 py-[4px] font-label-md text-[13px] hover:bg-surface-container-high transition-colors flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px]">keyboard_return</span> Return
                        </button>
                      ) : isDisabled ? (
                        <button className="bg-surface-variant border border-outline-variant text-on-surface-variant font-label-md text-[13px] py-[6px] px-sm rounded-DEFAULT opacity-40 cursor-not-allowed flex items-center gap-xs" disabled>
                          <span className="material-symbols-outlined text-[16px]">lock</span> Borrow
                        </button>
                      ) : (
                        <button onClick={() => handleBorrow(book.id)} className="bg-primary text-on-primary rounded-DEFAULT px-4 py-2 font-label-md text-[13px] hover:bg-tertiary-container transition-colors">
                          Borrow
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-on-surface-variant">
              <span className="material-symbols-outlined text-4xl mb-2 opacity-50">search_off</span>
              <p className="font-body-lg text-body-lg">No books found matching "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-4 text-primary font-label-md hover:underline"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden bg-white/90 dark:bg-slate-950/90 backdrop-blur-md fixed bottom-0 w-full z-50 border-t border-slate-200 dark:border-slate-800 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="fixed bottom-0 left-0 w-full flex justify-around items-center h-16 px-4 pb-safe">
          <button className="flex flex-col items-center justify-center text-slate-900 dark:text-slate-50 font-bold scale-95 active:scale-90 transition-transform w-1/4">
            <span className="material-symbols-outlined mb-[2px]" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
            <span className="font-serif text-[11px] font-medium Newsreader">Catalog</span>
          </button>
          <button className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 scale-95 active:scale-90 transition-transform w-1/4">
            <span className="material-symbols-outlined mb-[2px]" style={{ fontVariationSettings: "'FILL' 0" }}>auto_stories</span>
            <span className="font-serif text-[11px] font-medium Newsreader">My Books</span>
          </button>
          <button className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 scale-95 active:scale-90 transition-transform w-1/4">
            <span className="material-symbols-outlined mb-[2px]" style={{ fontVariationSettings: "'FILL' 0" }}>bookmark</span>
            <span className="font-serif text-[11px] font-medium Newsreader">Saved</span>
          </button>
          <button className="flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 scale-95 active:scale-90 transition-transform w-1/4">
            <span className="material-symbols-outlined mb-[2px]" style={{ fontVariationSettings: "'FILL' 0" }}>person</span>
            <span className="font-serif text-[11px] font-medium Newsreader">Account</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
