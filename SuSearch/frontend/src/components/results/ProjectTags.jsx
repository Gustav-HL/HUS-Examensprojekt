/**
 * Displays project tags that are separated by a middle dot.
 * 
 * @param {Object} props - Component properties.
 * @param {string[]} [props.tags=[]]-  The list of project tags to display.
 * @returns 
 */

export default function ProjectTags({ entities = [], keywords = [] }) {

    return (
        <div className="flex flex-wrap gap-2">
    {entities.map((entity, i) => (
        <p key={`ner-${i}`} className="rounded-full bg-blue-100 px-2.5 py-0.5 text-sm text-blue-800">
            {entity}
        </p>
    ))}
    {keywords.map((keyword, i) => (
        <p key={`kw-${i}`} className="rounded-full bg-green-100 px-2.5 py-0.5 text-sm text-green-800">
            {keyword}
        </p>
    ))}
</div>
    );
}