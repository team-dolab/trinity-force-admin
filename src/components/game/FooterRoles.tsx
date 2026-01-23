/**
 * Footer Roles Component - 직업 인원 현황
 */
'use client';

import styles from './game.module.css';

interface FooterRolesProps {
  merchant: number;
  alchemist: number;
  thief: number;
}

const ROLES = [
  { id: 'merchant', name: '상인', icon: 'fa-scale-balanced', colorClass: 'roleMerchant' },
  { id: 'alchemist', name: '연금술사', icon: 'fa-flask', colorClass: 'roleAlchemist' },
  { id: 'thief', name: '도둑', icon: 'fa-user-secret', colorClass: 'roleThief' },
] as const;

export default function FooterRoles({ merchant, alchemist, thief }: FooterRolesProps) {
  const counts = { merchant, alchemist, thief };

  return (
    <div className={styles.footerRoles}>
      {ROLES.map(({ id, name, icon, colorClass }) => (
        <div key={id} className={`${styles.roleCard} ${styles[colorClass]}`}>
          <div className={styles.roleHeader}>
            <i className={`fa-solid ${icon} ${styles.roleIcon}`} />
            <span className={styles.roleName}>{name}</span>
          </div>
          <div className={styles.roleCountBox}>
            <span className={styles.roleCount}>{counts[id]}</span>
            <span className={styles.roleLabel}>명</span>
          </div>
        </div>
      ))}
    </div>
  );
}
