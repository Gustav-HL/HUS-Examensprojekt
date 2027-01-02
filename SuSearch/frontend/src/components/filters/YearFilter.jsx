import { useState, useMemo, useEffect } from 'react';
import './YearFilter.css';

export default function YearFilter({
  title = 'År',
  selectedRange = null,
  onChange,
  options = [],
  includeUndated = true,
  onIncludeUndatedChange,
  hasUndated = false
}) {
  const { minYear, maxYear, hasYears } = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;

    for (let i = 0; i < options.length; i++) {
      const date = options[i];
      if (!date) continue;
      const year = parseInt(String(date).slice(0, 4), 10);
      if (Number.isNaN(year)) continue;
      if (year < min) min = year;
      if (year > max) max = year;
    }

    if (min === Infinity) {
      return { minYear: 2000, maxYear: new Date().getFullYear(), hasYears: false };
    }

    return { minYear: min, maxYear: max, hasYears: true };
  }, [options]);

  // Lokalt state så slidern känns helt mjuk medan man drar
  const [draftRange, setDraftRange] = useState(selectedRange);

  useEffect(() => {
    setDraftRange(selectedRange);
  }, [selectedRange]);

  const activeRange = draftRange ?? selectedRange;
  const startYear = activeRange ? Math.max(minYear, activeRange[0]) : minYear;
  const endYear = activeRange ? Math.min(maxYear, activeRange[1]) : maxYear;
  const span = maxYear - minYear;

  const startPercent = span === 0 ? 0 : ((startYear - minYear) / span) * 100;
  const endPercent = span === 0 ? 100 : ((endYear - minYear) / span) * 100;

  const handleStartChange = (event) => {
    const nextStart = Math.min(Number(event.target.value), endYear);
    setDraftRange([nextStart, endYear]);
  };

  const handleEndChange = (event) => {
    const nextEnd = Math.max(Number(event.target.value), startYear);
    setDraftRange([startYear, nextEnd]);
  };

  const commitRange = () => {
    if (draftRange) {
      onChange(draftRange);
    }
  };

  return (
    <fieldset className="filter-group year-filter">
      <legend className="filter-group-title">
        {title}
      </legend>

      {!hasYears ? (
        <p className="filter-empty-message">
          Inga datum tillgängliga.
        </p>
      ) : (
        <div className="year-range-wrapper">
          <div className="year-range-track-container">
            <div className="year-range-track" />

            <div className="year-range-active" style={{ left: `${startPercent}%`, width: `${endPercent - startPercent}%` }} />
            <span className="year-range-badge" style={{ left: `${startPercent}%` }} aria-hidden="true">
              {startYear}
            </span>

            <span className="year-range-badge year-range-badge-end" style={{ left: `${endPercent}%` }} aria-hidden="true">
              {endYear}
            </span>

            <input
              type="range"
              className="year-range-input"
              min={minYear}
              max={maxYear}
              step={1}
              value={startYear}
              disabled={span === 0}
              aria-label="Startår"
              onChange={handleStartChange}
              onPointerUp={commitRange}
              onKeyUp={commitRange}
            />

            <input
              type="range"
              className="year-range-input"
              min={minYear}
              max={maxYear}
              step={1}
              value={endYear}
              disabled={span === 0}
              aria-label="Slutår"
              onChange={handleEndChange}
              onPointerUp={commitRange}
              onKeyUp={commitRange}
            />
          </div>

          {onIncludeUndatedChange && (
            <label
              className={`filter-option shrink-0 whitespace-nowrap ${
                !hasUndated ? 'cursor-not-allowed opacity-50' : ''
              }`}
              title={!hasUndated ? 'Inga dokument saknar datum i denna sökningen' : undefined}
            >
              <input
                type="checkbox"
                className="filter-checkbox"
                checked={includeUndated}
                disabled={!hasUndated}
                onChange={(event) => onIncludeUndatedChange(event.target.checked)}
              />

              <span className="filter-option-text">
                Inkludera dokument utan datum
              </span>
            </label>
          )}
        </div>
      )}
    </fieldset>
  );
}