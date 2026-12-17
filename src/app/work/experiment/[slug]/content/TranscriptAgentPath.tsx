import type { CSSProperties } from 'react';
import './transcript-mcp-path.css';

// The planned agent access (MCP), drawn on the launch film's grille: the
// original stays on the Mac and only the anonymized copy goes to the agent.
// Markup and CSS come from the film's MCP piece, round 3. The sample labels
// follow what Anonymize writes ("Person A", "Place A").
// The caption and the copy next to it say the feature is planned; the drawing
// itself carries no "planned" label (André's call).
const hole = (left: number, k: number, o: number) =>
  ({ left: `${left}em`, '--k': k, '--o': o }) as CSSProperties;

export function TranscriptAgentPath({ caption }: { caption: string }) {
  return (
    <figure className="mcp-path" aria-labelledby="mcp-path-title">
      <div className="mcp-path__canvas">
        <h3 className="mcp-path__title" id="mcp-path-title">
          Ask an agent about your meetings
        </h3>
        <section
          className="mcp-node mcp-node--mac"
          aria-labelledby="mcp-path-mac"
        >
          <h4 className="mcp-node__name" id="mcp-path-mac">
            Transcript
          </h4>
          <p className="mcp-node__where">on your Mac</p>
          <ul className="mcp-items">
            <li className="mcp-item mcp-item--kept">
              <span className="mcp-item__name">Original</span>
              <span className="mcp-item__sample">Lena · Malmö</span>
              <span className="mcp-sr">, stays on your Mac</span>
            </li>
            <li className="mcp-item mcp-item--shared">
              <span className="mcp-item__name">Anonymized copy</span>
              <span className="mcp-item__sample">
                Person A · <span className="mcp-place">Place A</span>
              </span>
              <span className="mcp-sr">, shared with the agent</span>
            </li>
          </ul>
        </section>
        <p className="mcp-link">
          <span
            className="mcp-link__hole"
            style={hole(26.53, 0.62, 0.66)}
            aria-hidden
          />
          <span
            className="mcp-link__hole"
            style={hole(28.25, 0.72, 0.76)}
            aria-hidden
          />
          <span className="mcp-sr">
            Only the anonymized copy goes to the agent, through
          </span>
          <span className="mcp-link__pill">MCP</span>
          <span
            className="mcp-link__hole"
            style={hole(35.14, 0.88, 0.9)}
            aria-hidden
          />
          <span
            className="mcp-link__hole"
            style={hole(36.87, 1, 1)}
            aria-hidden
          />
        </p>
        <section
          className="mcp-node mcp-node--agent"
          aria-labelledby="mcp-path-agent"
        >
          <h4 className="mcp-node__name" id="mcp-path-agent">
            Agent
          </h4>
          <p className="mcp-node__where">may run outside your Mac</p>
          <dl className="mcp-verbs">
            <dt>List</dt>
            <dd>your transcripts</dd>
            <dt>Search</dt>
            <dd>what was said</dd>
            <dt>Read</dt>
            <dd>a summary or the turns</dd>
          </dl>
        </section>
      </div>
      <figcaption className="mt-3 text-balance text-center font-sans text-sm text-surface-dark-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
