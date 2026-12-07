'use client';
import { DEVELOPER, openDeveloperIntro } from './developer';

/** "Developed by Amit Prajapati" with the profile photo — click opens the developer popup */
export default function DeveloperCredit({ prefix = '', className = '' }) {
  return (
    <button type="button" onClick={openDeveloperIntro} title={`View ${DEVELOPER.name}'s profile`} className={`dev-credit ${className}`}>
      <img src={DEVELOPER.photo} alt="" width={28} height={28} />
      <span>
        {prefix}Developed by <strong>{DEVELOPER.name}</strong>
      </span>
    </button>
  );
}
