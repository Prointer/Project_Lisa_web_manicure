import React from 'react'

interface ServicesCardProps{
	icon: React.ReactNode;
	title:string;
	description:string;
}
const ServicesCard: React.FC<ServicesCardProps> = ({icon,title, description}) => {
	return(
				<div className="service-card">
          <div className='icon'>{icon}</div>
          <h3>{title}</h3>
					{description && <p>{description}</p>}
        </div>
	);
};

export default ServicesCard;