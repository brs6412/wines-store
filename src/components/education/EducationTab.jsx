import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EducationTab = ({ viniInfo }) => {
  const itemsPerPage = 4;
  const [page, setPage] = useState(0);

  const startIndex = page * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = viniInfo.slice(startIndex, endIndex);

  const totalPages = Math.ceil(viniInfo.length / itemsPerPage);

  return (
    <div className="content-card">
      <h2>Viticulture & Winemaking</h2>

      <div className="education-grid">
        {currentItems.map((info, index) => (
          <div key={index} className="education-card">
            <h3>{info.topic}</h3>
            <p>{info.desc}</p>
          </div>
        ))}
      </div>

      {/* Pagination buttons with Lucide icons */}
      <div className="pagination-buttons" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <button
          onClick={() => setPage(prev => Math.max(prev - 1, 0))}
          disabled={page === 0}
          className="icon-button"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => setPage(prev => Math.min(prev + 1, totalPages - 1))}
          disabled={page === totalPages - 1}
          className="icon-button"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="info-box tasting-basics">
        <h3>Wine Tasting Basics</h3>
        <ol>
          <li><strong>Look:</strong> Observe the color and clarity</li>
          <li><strong>Swirl:</strong> Release the aromas by gently swirling</li>
          <li><strong>Smell:</strong> Identify the bouquet and notes</li>
          <li><strong>Sip:</strong> Let it coat your palate</li>
          <li><strong>Savor:</strong> Note the finish and aftertaste</li>
        </ol>
        <h3>Wine Tasting DO NOTs</h3>
        <ul>
          <li><strong>Smoke before drinking!</strong> This can affect your ability to smell and taste wine.</li>
          <li><strong>Wear strong scents!</strong> Your brain will become desensitized to your own scent, making it tough to smell wine.</li>
          <li><strong>Drink strong beverages beforehand!</strong> Coffee, energy drinks, sweet and diet beverages can dramatically affect the balance and flavors of the wine.</li>
          <li><strong>Skip meals before tasting!</strong> Alcohol affects you differently on an empty stomach.</li>
          <li><strong>Eat spicy foods beforehand!</strong> This can affect your ability to taste or distinguish flavors.</li>
          <li><strong>Brush your teeth beforehand!</strong> This can affect your ability to taste flavors.</li>
          <li><strong>Brush your teeth after tasting!</strong> The acidity in wine can damage teeth enamel.</li>
        </ul>
      </div>
    </div>
  );
};

export default EducationTab;

