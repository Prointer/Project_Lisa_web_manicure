import React from 'react'
import type { ServiceGroup } from '../data/services'

interface PriceGroupProps {
  group: ServiceGroup;
  icon: React.ReactNode;
  isCollapsible: boolean;
  isOpen: boolean;
}

const PriceGroup: React.FC<PriceGroupProps> = ({ group, icon, isCollapsible, isOpen }) => {
  const heading = (
    <>
      <span className="price-group-icon" aria-hidden="true">{icon}</span>
      <h3>{group.title}</h3>
    </>
  );
  const body = (
    <>
      <p className="price-group-text">{group.description}</p>
      <ul className="price-list">
        {group.items.map(({ name, time, price }) => (
          <li key={name}>
            <span className="price-name">{name}</span>
            <span className="price-value">{price}</span>
            <span className="price-time">{time}</span>
          </li>
        ))}
      </ul>
    </>
  );

  return isCollapsible ? (
    <details className="price-group" open={isOpen}>
      <summary className="price-group-head">{heading}</summary>
      {body}
    </details>
  ) : (
    <div className="price-group">
      <div className="price-group-head">{heading}</div>
      {body}
    </div>
  );
};

export default PriceGroup;
