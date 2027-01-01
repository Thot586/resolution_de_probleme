      // Ce schéma de décision aide à préparer une action ; il ne juge pas le danger à la place de la personne.
      const firstStepDecisionDiagram = (scale) => {
        const decision = {
          personal: {
            inFigure: ["Moi ou une", "autre personne"],
            inText: "Pour un pas personnel, je vérifie si quelqu’un d’autre est concerné et doit donner son accord.",
          },
          shared: {
            inFigure: ["L’autre", "personne"],
            inText: "Entre personnes, l’autre doit pouvoir accepter ou refuser librement, sans pression ni peur.",
          },
          organization: {
            inFigure: ["Responsable", "du test"],
            inText: "Dans une équipe, je vérifie qui peut autoriser le test et j’écoute les personnes qu’il touche.",
          },
          public: {
            inFigure: ["Personnes", "représentées"],
            inText: "Dans une démarche publique, je demande l’accord avant de parler au nom d’autres personnes ; l’autorité compétente décide de la mesure demandée.",
          },
        }[scale];
        return `<details class="decision-guide section-gap" id="action-decision-diagram">
          <summary>Avant d’agir : voir les questions à se poser en schéma</summary>
          <div class="details-body">
            <p class="hint diagram-scroll-hint">Sur un écran étroit, je peux faire glisser le dessin horizontalement. Les choix sont aussi écrits dans « Lire en texte ».</p>
            <figure class="teaching-figure decision-figure scrollable-diagram" tabindex="0">
              <svg viewBox="0 0 320 812" role="img" aria-labelledby="first-step-flow-title first-step-flow-desc" xmlns="http://www.w3.org/2000/svg">
                <title id="first-step-flow-title">Vérifier la sécurité et l’accord avant mon premier pas</title>
                <desc id="first-step-flow-desc">Si le pas n’est pas sûr ou si j’ai un doute, je fais une pause et cherche un soutien adapté. S’il est sûr, je vérifie l’accord nécessaire. Sans accord, je le demande ; avec l’accord ou s’il n’est pas requis, j’essaie un petit pas et j’observe un signe de progrès.</desc>
                <!-- Les sorties de gauche arrêtent l'essai ; les sorties de droite permettent de poursuivre. Les mots indiquent le sens sans dépendre des couleurs. -->
                <g font-family="system-ui, sans-serif" text-anchor="middle">
                  <rect x="6" y="8" width="308" height="76" rx="13" fill="#ffffff" stroke="#6f7d78" stroke-width="2"/>
                  <text x="160" y="40" fill="#202b50" font-size="22" font-weight="700">Mon premier pas</text> <text x="160" y="65" fill="#202b50" font-size="22" font-weight="700">envisagé</text>
                  <path d="M160 85v16m-5-6 5 6 5-6" fill="none" stroke="#285b9d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M160 104 308 194 160 284 12 194Z" fill="#edf3fb" stroke="#285b9d" stroke-width="2"/>
                  <text x="160" y="176" fill="#202b50" font-size="21" font-weight="700">Ce pas est-il sûr</text>
                  <text x="160" y="204" fill="#202b50" font-size="20">pour moi et</text> <text x="160" y="229" fill="#202b50" font-size="20">les autres ?</text>
                  <path d="M12 194H4v107m-5-5 5 5 5-5M308 194h8v107m-5-5 5 5 5-5" fill="none" stroke="#285b9d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <text x="80" y="290" fill="#75490f" font-size="20" font-weight="700">Non ou doute</text>
                  <text x="240" y="290" fill="#285b9d" font-size="20" font-weight="700">Oui</text>
                  <rect x="4" y="302" width="152" height="132" rx="12" fill="#fff4dc" stroke="#a56b23" stroke-width="2"/>
                  <text x="80" y="333" fill="#51370f" font-size="20" font-weight="700">Je fais</text> <text x="80" y="358" fill="#51370f" font-size="20" font-weight="700">une pause</text>
                  <text x="80" y="388" fill="#51370f" font-size="20">et cherche</text> <text x="80" y="413" fill="#51370f" font-size="20">de l’aide</text>
                  <rect x="164" y="302" width="152" height="132" rx="12" fill="#edf6ee" stroke="#39705c" stroke-width="2"/>
                  <text x="240" y="333" fill="#202b50" font-size="20" font-weight="700">Je vérifie</text> <text x="240" y="358" fill="#202b50" font-size="20" font-weight="700">l’accord</text>
                  <text x="240" y="388" fill="#4f5c78" font-size="20" data-decision-actor><tspan x="240" y="388">${decision.inFigure[0]}</tspan> <tspan x="240" y="413">${decision.inFigure[1]}</tspan></text>
                  <path d="M240 435v14h-80v12m-5-5 5 5 5-5" fill="none" stroke="#285b9d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M160 462 308 552 160 642 12 552Z" fill="#edf3fb" stroke="#285b9d" stroke-width="2"/>
                  <text x="160" y="534" fill="#202b50" font-size="21" font-weight="700">Ai-je l’accord</text>
                  <text x="160" y="562" fill="#202b50" font-size="20">requis pour ce</text> <text x="160" y="587" fill="#202b50" font-size="20">pas ?</text>
                  <path d="M12 552H4v119m-5-5 5 5 5-5M308 552h8v119m-5-5 5 5 5-5" fill="none" stroke="#285b9d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <text x="80" y="658" fill="#75490f" font-size="20" font-weight="700">Non</text>
                  <text x="240" y="637" fill="#285b9d" font-size="20" font-weight="700">Oui ou</text> <text x="240" y="660" fill="#285b9d" font-size="20" font-weight="700">pas requis</text>
                  <rect x="4" y="672" width="152" height="132" rx="12" fill="#fff4dc" stroke="#a56b23" stroke-width="2"/>
                  <text x="80" y="703" fill="#51370f" font-size="20" font-weight="700">Je demande</text> <text x="80" y="728" fill="#51370f" font-size="20" font-weight="700">l’accord</text>
                  <text x="80" y="758" fill="#51370f" font-size="20">ou change</text> <text x="80" y="783" fill="#51370f" font-size="20">de piste</text>
                  <rect x="164" y="672" width="152" height="132" rx="12" fill="#edf6ee" stroke="#39705c" stroke-width="2"/>
                  <text x="240" y="703" fill="#202b50" font-size="20" font-weight="700">J’essaie</text> <text x="240" y="728" fill="#202b50" font-size="20" font-weight="700">petit</text>
                  <text x="240" y="758" fill="#202b50" font-size="20">et je fais</text> <text x="240" y="783" fill="#202b50" font-size="20">le point</text>
                </g>
              </svg>
              <figcaption>${decision.inText} Ce dessin aide à préparer une décision ; il ne détermine pas si une situation est sans danger.</figcaption>
              <button type="button" class="btn small figure-save no-print lx-touche lx-touche--petite" data-save-figure>Enregistrer l’image</button>
            </figure>
            <details class="diagram-text-fold">
              <summary>Lire en texte</summary>
              <div class="details-body">
            <ol class="diagram-reading diagram-text">
              <li><strong>Si je ne suis pas sûr ou si j’ai un doute :</strong> je fais une pause et cherche une aide adaptée. <a href="#securite">Voir les repères de sécurité</a>.</li>
              <li><strong>Si le pas est sûr :</strong> je vérifie qui doit décider ou donner son accord. ${decision.inText}</li>
              <li><strong>Si l’accord manque :</strong> je le demande sans forcer. En cas de refus, je change de piste ou cherche un autre soutien. S’il est présent ou non requis, je peux essayer un petit pas, observer un signe de progrès et faire le point.</li>
            </ol>
              </div>
            </details>
            <p class="source-note">Ces questions aident à réfléchir. Elles ne mesurent pas le danger. Les réponses dépendent de la situation. <a href="#ref-4">[4]</a> <a href="#ref-22">[22]</a> <a href="#ref-33">[33]</a></p>
          </div>
        </details>`;
      };
