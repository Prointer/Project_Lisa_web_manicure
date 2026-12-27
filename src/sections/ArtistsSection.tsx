import React from 'react'
import ArtistCard from '../components/ArtistCard'
import InstagramIcon from '../components/icons/InstagramSVG'
import { asset } from '../utils/asset'

const ArtistsSection: React.FC = () => {
	return (
		<section className="artists-section" id="stylistki">
			<div className="section-head">
				<h2>Poznaj Nasze <span className="script">Stylistki</span></h2>
				<p>Pełne pasji profesjonalistki, które tworzą piękno w każdym detalu.</p>
			</div>

			<div className='artists-grid'>
				<ArtistCard
					name='Eliza'
					linkBks='https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki/staffer/471376#ba_s=dl_1'
					linkInst='https://www.instagram.com/la_studio_nails_/'
					picture={
						<img
								src={asset('Worker_1_480.webp')}
								alt='Zdjęcie Elizy'
								width='480'
								height='480'
							loading='lazy'
							/>
					}
					icon={<InstagramIcon />}
				/>

				<ArtistCard
					name='Justyna'
					linkBks='https://booksy.com/pl-pl/220870_la-studio-nails_paznokcie_4224_zabki/staffer/710157#ba_s=dl_1'
					linkInst='https://www.instagram.com/la_studio_nails_/'
					picture={
						<img
								src={asset('Worker_2_480.webp')}
								alt='Zdjęcie Justyny'
								width='480'
								height='480'
							loading='lazy'
							/>
					}
					icon={<InstagramIcon />}
				/>
			</div>
		</section>
	)
}

export default ArtistsSection
