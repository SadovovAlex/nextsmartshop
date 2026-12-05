"use client";

import React, { useEffect, useState } from "react";

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    // Check if user has already given consent
    const hasConsent = localStorage.getItem("cookieConsent");
    if (!hasConsent) {
      setShowConsent(true);
    }
  }, []);

  const acceptConsent = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowConsent(false);
  };

  if (!showConsent) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 md:p-6 max-w-4xl mx-auto cookie-consent">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            Мы собираем этот чертов куки, как и все, для корректной работы сайта и аналитики. 
            Подробнее — в{" "}
            <a href="/cookie" className="text-blue-600 hover:text-blue-800 underline">
              Политике использования cookie
            </a>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row flex-shrink-0 gap-2 sm:gap-3">
          <button onClick={acceptConsent} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 whitespace-nowrap">Принять</button>
          <button onClick={() => { localStorage.setItem("cookieConsent", "declined"); setShowConsent(false); }} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 whitespace-nowrap">Только необходимые</button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;