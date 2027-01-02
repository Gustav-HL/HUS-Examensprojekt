import { useMemo } from 'react';
import './YearFilter.css';

// Filter by year using a 2 point slider.
// Takes the 4 first numbers in creation_date data uses it in finding the span of dates and filtering cards outside that span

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
    const years = options
      .filter(Boolean)
      .map((date) => parseInt(String(date).slice(0, 4), 10))
      .filter((year) => !Number.isNaN(year));

    if (years.length === 0) {
      return { minYear: 2000, maxYear: new Date().getFullYear(), hasYears: false };
    }

    return {
      minYear: Math.min(...years),
      maxYear: Math.max(...years),
      hasYears: true
    };
  }, [options]);

  const startYear = selectedRange ? Math.max(minYear, selectedRange[0]) : minYear;
  const endYear = selectedRange ? Math.min(maxYear, selectedRange[1]) : maxYear;
  const span = maxYear - minYear;

  const startPercent = span === 0 ? 0 : ((startYear - minYear) / span) * 100;
  const endPercent = span === 0 ? 100 : ((endYear - minYear) / span) * 100;

  const handleStartChange = (event) => {
    const nextStart = Math.min(Number(event.target.value), endYear);
    onChange([nextStart, endYear]);
  };

  const handleEndChange = (event) => {
    const nextEnd = Math.max(Number(event.target.value), startYear);
    onChange([startYear, nextEnd]);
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

            <div className="year-range-active" style={{left: `${startPercent}%`, width: `${endPercent - startPercent}%` }}/>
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