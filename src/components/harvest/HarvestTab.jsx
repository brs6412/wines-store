import React from 'react';

const monthMap = {
  January: 0, February: 1, March: 2, April: 3, May: 4, June: 5,
  July: 6, August: 7, September: 8, October: 9, November: 10, December: 11
};

// Add informational notes for each region
const regionInfo = {
  'Northern Hemisphere (France, Italy, Spain)': 'Harvest occurs in late summer to early fall; cooler climates preserve acidity and elegance in wines.',
  'Southern Hemisphere (Australia, NZ, Chile)': 'Harvest occurs in late summer (Feb-Apr); warmer climates yield riper grapes and higher sugar levels.',
  'California, USA': 'Harvest timing varies by varietal and elevation, with cooler coastal regions picked later than warmer inland areas.',
  'South Africa': 'Typically mid-summer harvest; climate and varietal influence the sugar-acid balance in grapes.'
};

const getCurrentPhase = (months) => {
  const now = new Date();
  const currentMonth = now.getMonth();

  const [startStr, endStr] = months.split(' - ');
  const start = monthMap[startStr.trim()];
  const end = monthMap[endStr.trim()];

  if (start <= end) {
    return currentMonth >= start && currentMonth <= end ? 'In Harvest' : 'Not in Harvest';
  } else {
    // Handles ranges crossing year-end
    return currentMonth >= start || currentMonth <= end ? 'In Harvest' : 'Not in Harvest';
  }
};

const HarvestTab = ({ schedules }) => {
  return (
    <div className="content-card">
      <h2>Global Harvest Schedules</h2>
      <div className="harvest-list">
        {schedules.map((schedule, index) => (
          <div key={index} className="harvest-item">
            <h3>{schedule.region}</h3>
            <p className="harvest-months">{schedule.months}</p>
            <p className="harvest-notes">{schedule.notes}</p>
            <p className="harvest-phase">
              <strong>Current Phase:</strong> {getCurrentPhase(schedule.months)}
            </p>
            <p className="harvest-info">
              <strong>Region Info:</strong> {regionInfo[schedule.region]}
            </p>
          </div>
        ))}
      </div>
      <div className="info-box">
        <p>
          <strong>Did you know?</strong> Harvest timing affects wine character. Earlier harvests
          produce lighter, more acidic wines, while later harvests yield richer, fuller-bodied wines. Climate and hemisphere differences cause regional variations in harvest periods and grape ripeness.
        </p>
      </div>
    </div>
  );
};

export default HarvestTab;

