function favorites() {
	const cardButtons = document.querySelectorAll('.card__btn-fav');
	const panel = document.querySelector('[data-favorites-panel]');
	const list = document.querySelector('[data-favorites-list]');
	const empty = document.querySelector('[data-favorites-empty]');
	const toggle = document.querySelector('[data-favorites-toggle]');
	const counter = document.querySelector('[data-favorites-count]');

	if (!panel || !list || !toggle) {
		return;
	}

	var items = [];

	cardButtons.forEach(function (btn) {
		btn.addEventListener('click', function () {
			var card = btn.closest('.card');
			if (!card) return;

			var id = card.dataset.productId;
			if (!id) return;

			var index = items.findIndex(function (item) {
				return item.id === id;
			});

			if (index > -1) {
				items.splice(index, 1);
				btn.classList.remove('card__btn-fav--selected');
			} else {
				var titleEl = card.querySelector('.card__title a');
				var priceEl = card.querySelector('.card__price');
				var imgEl = card.querySelector('.card__img');

				items.push({
					id: id,
					title: titleEl ? titleEl.textContent.trim() : '',
					price: priceEl ? priceEl.textContent.trim() : '',
					img: imgEl ? imgEl.src : '',
				});

				btn.classList.add('card__btn-fav--selected');
			}

			render();
		});
	});

	function render() {
		list.innerHTML = '';

		if (!items.length) {
			if (empty) empty.style.display = 'block';
			var tw = document.querySelector('.favorites__total-wrap');
			if (tw) tw.style.display = 'none';
		} else {
			if (empty) empty.style.display = 'none';

			items.forEach(function (item) {
				var row = document.createElement('div');
				row.className = 'favorites__item';
				row.dataset.id = item.id;

				var imgHtml = item.img
					? '<img class="favorites__item-img" src="' + item.img + '" alt="">'
					: '';

				row.innerHTML =
					'<div class="favorites__item-pic">' + imgHtml + '</div>' +
					'<div class="favorites__item-info">' +
					'<div class="favorites__item-title">' + item.title + '</div>' +
					'<div class="favorites__item-bottom">' +
					'<div class="favorites__item-price">' + item.price + '</div>' +
					'<button class="favorites__item-remove" type="button">&times;</button>' +
					'</div></div>';

				row.querySelector('.favorites__item-remove').addEventListener('click', function () {
					removeById(item.id);
				});

				list.appendChild(row);
			});

			var totalEl = document.querySelector('[data-favorites-total]');
			if (totalEl) {
				var sum = items.reduce(function (acc, it) {
					var num = parseFloat(String(it.price).replace(/[^0-9.]/g, '')) || 0;
					return acc + num;
				}, 0);
				totalEl.textContent = '$' + (sum % 1 === 0 ? sum : sum.toFixed(2));
				totalEl.closest('.favorites__total-wrap').style.display = 'flex';
			}
		}

		if (counter) {
			if (items.length) {
				counter.textContent = String(items.length);
				counter.style.display = 'inline-flex';
			} else {
				counter.textContent = '';
				counter.style.display = 'none';
			}
		}
	}

	function removeById(id) {
		var index = items.findIndex(function (item) {
			return item.id === id;
		});

		if (index === -1) return;

		items.splice(index, 1);

		var card = document.querySelector('.card[data-product-id="' + id + '"]');
		if (card) {
			var btn = card.querySelector('.card__btn-fav');
			if (btn) {
				btn.classList.remove('card__btn-fav--selected');
			}
		}

		render();
	}

	toggle.addEventListener('click', function () {
		panel.classList.toggle('favorites--open');
	});

	render();
}

export default favorites;

