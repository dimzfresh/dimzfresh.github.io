import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/shared/lib/hooks';
import { useT } from '@/shared/i18n';
import { itemKey, stack } from '../model/stack';
import './terminal.css';

const command = 'stack --all';

export function StackTerminal() {
  const reduce = useReducedMotion();
  const t = useT();
  const [typed, setTyped] = useState(reduce ? command.length : 0);

  useEffect(() => {
    if (typed >= command.length) return;
    const id = setTimeout(() => setTyped((n) => n + 1), 55);
    return () => clearTimeout(id);
  }, [typed]);

  const done = typed >= command.length;
  return (
    <div className="term" data-theme="ink">
      <p>
        <span className="term-p">dz@studio ~ %</span> {command.slice(0, typed)}
        {!done && <span className="caret" />}
      </p>
      {done && (
        <div className="term-out">
          {stack.map((b) => (
            <section key={b.id}>
              <p className="term-h"># {t(b.title)}</p>
              {b.groups.map((g) => (
                <p key={g.label?.ru ?? b.id}>
                  {g.label && <span className="term-k">{t(g.label).padEnd(15, ' ')}</span>}
                  {g.items.map((i) => (
                    <span className="term-tag" key={itemKey(i)}>
                      {typeof i === 'string' ? i : t(i)}
                    </span>
                  ))}
                </p>
              ))}
            </section>
          ))}
          <p>
            <span className="term-p">dz@studio ~ %</span> <span className="caret" />
          </p>
        </div>
      )}
    </div>
  );
}
