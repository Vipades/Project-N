import type { Silhouette as SilhouetteType } from "@/lib/types";

export function SilhouetteShape({ type }: { type: SilhouetteType }) {
  switch (type) {
    case "hoodie":
      return (
        <>
          <path d="M70 56 Q100 28 130 56 L152 67 L177 106 L156 119 L142 95 L142 166 L58 166 L58 95 L44 119 L23 106 L48 67 Z" />
          <path
            d="M79 61 Q100 83 121 61"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M58 150 L142 150 L142 166 L58 166 Z" opacity="0.6" />
        </>
      );
    case "tee":
      return (
        <>
          <path d="M64 56 L86 48 Q100 61 114 48 L136 56 L170 91 L149 107 L135 89 L135 166 L65 166 L65 89 L51 107 L30 91 Z" />
          <path
            d="M86 48 Q100 68 114 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      );
    case "crew":
      return (
        <>
          <path d="M64 52 L85 46 Q100 60 115 46 L136 52 L174 87 L164 106 L139 86 L139 166 L61 166 L61 86 L36 106 L26 87 Z" />
          <path
            d="M85 46 Q100 66 115 46"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M61 150 L139 150 L139 166 L61 166 Z" opacity="0.6" />
        </>
      );
    case "pants":
      return (
        <>
          <path d="M60 40 L140 40 L145 172 L108 172 L100 102 L92 172 L55 172 Z" />
          <path
            d="M100 40 L100 102"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.45"
          />
          <path d="M60 40 L140 40 L140 54 L60 54 Z" opacity="0.55" />
        </>
      );
    case "shorts":
      return (
        <>
          <path d="M58 52 L142 52 L145 124 L108 124 L100 92 L92 124 L55 124 Z" />
          <path d="M58 52 L142 52 L142 64 L58 64 Z" opacity="0.55" />
        </>
      );
    case "cap":
      return (
        <>
          <path d="M42 120 Q48 58 100 58 Q152 58 158 120 Z" />
          <path d="M42 120 L166 120 Q178 134 158 137 L42 137 Z" opacity="0.82" />
          <path
            d="M100 58 L100 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.35"
          />
        </>
      );
    case "beanie":
      return (
        <>
          <path d="M52 112 Q52 56 100 56 Q148 56 148 112 Z" />
          <path d="M45 106 L155 106 L155 132 L45 132 Z" opacity="0.82" />
          <path
            d="M62 110 L62 128 M82 110 L82 128 M118 110 L118 128 M138 110 L138 128"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
        </>
      );
    case "jacket":
      return (
        <>
          <path d="M68 50 L86 43 L100 56 L114 43 L132 50 L154 62 L176 104 L154 116 L140 94 L140 166 L60 166 L60 94 L46 116 L24 104 L46 62 Z" />
          <path
            d="M100 56 L100 166"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            opacity="0.35"
          />
          <path d="M60 150 L140 150 L140 166 L60 166 Z" opacity="0.55" />
        </>
      );
    case "tote":
      return (
        <>
          <path
            d="M76 78 Q76 38 100 38 Q124 38 124 78"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
          />
          <path d="M52 78 L148 78 L155 172 L45 172 Z" />
        </>
      );
    case "belt":
      return (
        <>
          <path d="M28 94 L172 94 L172 112 L28 112 Z" />
          <path d="M150 86 L178 86 L178 120 L150 120 Z" opacity="0.55" />
          <path d="M156 92 L172 92 L172 114 L156 114 Z" opacity="0.2" />
        </>
      );
    case "tank":
      return (
        <>
          <path d="M74 48 L88 44 Q100 58 112 44 L126 48 L134 90 L120 92 L116 166 L84 166 L80 92 L66 90 Z" />
          <path
            d="M88 44 Q100 66 112 44"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            opacity="0.5"
          />
        </>
      );
    case "coat":
      return (
        <>
          <path d="M68 46 L86 40 L100 52 L114 40 L132 46 L154 60 L178 110 L156 122 L142 96 L146 180 L54 180 L58 96 L44 122 L22 110 L46 60 Z" />
          <path
            d="M100 52 L100 178 M86 40 L100 52 L114 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.4"
          />
          <path d="M54 116 L146 116 L146 128 L54 128 Z" opacity="0.5" />
        </>
      );
    case "skirt":
      return (
        <>
          <path d="M70 52 L130 52 L162 170 L38 170 Z" />
          <path d="M70 52 L130 52 L130 66 L70 66 Z" opacity="0.55" />
        </>
      );
    case "scarf":
      return (
        <>
          <path d="M56 50 L144 50 L144 86 L64 86 L66 158 L46 160 Z" />
          <path d="M104 86 L136 86 L138 162 L118 164 Z" opacity="0.75" />
        </>
      );
    case "backpack":
      return (
        <>
          <path d="M62 66 Q62 44 100 44 Q138 44 138 66 L146 166 L54 166 Z" />
          <path
            d="M80 52 Q80 34 100 34 Q120 34 120 52"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path d="M62 100 L138 100 L138 120 L62 120 Z" opacity="0.6" />
        </>
      );
    case "wallet":
      return (
        <>
          <path d="M40 78 L160 78 L160 132 L40 132 Z" />
          <path d="M40 78 L160 78 L160 94 L40 94 Z" opacity="0.6" />
          <path d="M96 96 L104 96 L104 116 L96 116 Z" opacity="0.4" />
        </>
      );
    case "visor":
      return (
        <>
          <path d="M50 92 Q52 62 100 62 Q148 62 150 92 Z" />
          <path d="M50 92 L166 100 Q174 114 154 118 L50 112 Z" opacity="0.85" />
        </>
      );
    case "boot":
      return (
        <>
          <path d="M70 44 L118 44 L120 120 L142 138 Q164 146 170 158 L170 170 L62 170 L62 120 Z" />
          <path d="M62 170 L170 170 L170 178 L62 178 Z" opacity="0.7" />
        </>
      );
    case "slide":
      return (
        <>
          <path d="M52 118 L122 112 Q142 112 152 126 Q160 138 148 146 L52 146 Z" />
          <path d="M52 146 L148 146 L148 154 L52 154 Z" opacity="0.7" />
        </>
      );
    case "shoe":
      return (
        <>
          <path d="M24 132 Q28 110 54 107 L78 107 Q92 90 109 95 L133 104 Q160 113 175 127 L178 143 L24 143 Z" />
          <path d="M24 143 L178 143 L178 152 L24 152 Z" opacity="0.75" />
          <path
            d="M70 108 L64 128 M88 103 L82 126 M106 101 L101 123"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            opacity="0.4"
          />
        </>
      );
    default:
      return null;
  }
}
