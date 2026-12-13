import './ResultCount.css';
/**
 * Visar hur många projekt som hittades vid en sökning.
 *
 * @param {Object} props - Komponentens egenskaper.
 * @param {number} props.count - Antal hittade projekt.
 */
export default function ResultCount({ 
  count = 0 }) {
  return (
    <div className="w-full self-start ml-2 p-2 pb-5 text-left">
      <h3 className="result-count" role="status">
        {count === 1
          ? '1 projekt hittades'
          : `${count} projekt hittades:`}
      </h3>
    </div>
  );
}
