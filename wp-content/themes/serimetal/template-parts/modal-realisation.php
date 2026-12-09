<?php
/**
 * Empty realisation modal.
 *
 * Printed once from the footer. The card click handler fills the title and
 * builds one Swiper slide per media URL stored on the card.
 *
 * @package Serimetal
 */
?>
<div class="realisation-modal" id="realisation-modal" hidden>
	<div class="realisation-modal__backdrop" data-realisation-close></div>
	<div class="realisation-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="realisation-modal-title" tabindex="-1">
		<article class="realisation-modal__panel">
			<header class="realisation-modal__head">
				<h2 id="realisation-modal-title" class="realisation-modal__title heading-medium"></h2>
				<button type="button" class="realisation-modal__close btn-outline btn-icon" data-realisation-close aria-label="Fermer">
					<i class="ph ph-x"></i>
				</button>
			</header>

			<div class="realisation-modal__gallery swiper" hidden>
				<div class="swiper-wrapper"></div>
			</div>
			<div class="realisation-modal__nav swiper-nav" hidden>
				<button type="button" class="swiper-prev btn-filled-secondary btn-icon btn-sm" aria-label="Précédent"><i class="ph ph-caret-left" aria-hidden="true"></i></button>
				<div class="swiper-pagination"></div>
				<button type="button" class="swiper-next btn-filled-secondary btn-icon btn-sm" aria-label="Suivant"><i class="ph ph-caret-right" aria-hidden="true"></i></button>
			</div>
		</article>
	</div>
</div>
