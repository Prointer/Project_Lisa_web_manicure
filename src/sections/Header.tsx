import React from 'react'
interface HeaderProps{
	
}

const Header: React.FC<HeaderProps> = ({}) => {
	return(
		<header className='header-container'>
			<div className='header-logo'>
				<img src='/logo_header' alt='logo' />
			</div>
		</header>
	)
}
export default Header;