import React from 'react'
import type { ServiceGroup } from '../data/services'

interface PriceGroupProps {
  group: ServiceGroup;
  isCollapsible: boolean;
  isOpen: boolean;
}

const PriceGroup: React.FC<PriceGroupProps> = ({ group, isCollapsible, isOpen }) => {
  const list = (
    <ul className="price-list">
      {group.items.map(({ name, time, price }) => (
        <li key={name}>
          <span className="price-name">{name}</span>
          <span className="price-value">{price}</span>
          <span className="price-time">{time}</span>
        </li>
      ))}
    </ul>
  );

  return isCollapsible ? (
    <details className="price-group" open={isOpen}>
      <summary><h3>{group.title}</h3></summary>
      <p>{group.description}</p>
      {list}
    </details>
  ) : (
    <div className="price-group">
      <div>
        <h3>{group.title}</h3>
        <p>{group.description}</p>
      </div>
      {list}
    </div>
  );
};

export default PriceGroup;
