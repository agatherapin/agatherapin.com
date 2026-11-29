// Small fixed label so visitors always know they are in an old version.
// A plain <a> on purpose: the live site is a different root layout, so the
// browser does a full page load and no archive style follows the visitor.

export default function ArchiveBadge() {
    return (
        <a className="archive-badge" href="/archive">
            <span className="archive-badge-dot" aria-hidden="true" />
            Archive v1 · mars–nov. 2026
            <span className="archive-badge-cta">Site actuel →</span>
        </a>
    );
}
