<script lang="ts" context="module">
	import { onMount } from 'svelte';

	import { images } from '$lib/assets';
	import {
		nine_years_old,
		rooftop_dog_tee,
		jons_schedule,
		more_touches,
		tom_electric_bass,
		jon_wolf_mother,
		long_days,
		neils_kit_aerial,
		edwin_banjo,
		selfies_raie_team,
		talia_wolf_mother,
		happy_with_take,
		wes_at_desk,
		day_four_fulfilled,
		tim_on_keys,
		day_four_schedule,
		talia_tim_strings,
		heather_accordion,
		jon_quieter_track,
		guide_vocals
	} from '$lib/assets/still-runnin-wild';
	import {
		chill_out_corner,
		wiring_up,
		secret_track,
		we_done,
		wes_and_teddy,
		en_route_eurostar
	} from '$lib/assets/the-wheelhouse';
	import { Caption, ImageGalleryModal, Images, Picture } from '$lib/components';
	import { VerticalSpacing } from '$lib/components/layout';
	import { updateGlobalFlags } from '$lib/stores';
	import { fade } from 'svelte/transition';
	import Measure from './measure.svelte';

	// ── STILL RUNNIN’ WILD … @ GMS ────────────────────────────────────────────
	// Collated source data: { img, caption } pairs
	const stillRunningWild = [
		{
			img: nine_years_old,
			caption: 'The start of everything … at nine years singin’ protest songs!'
		},
		{ img: rooftop_dog_tee, caption: 'Wes in our ‘Rooftop Dog’ tee … merch for the launch!' },
		{ img: jons_schedule, caption: 'Jon Dunn’s crazy schedule – pure magic!' },
		{ img: more_touches, caption: 'Job done Wes? … mmhh just a couple more touches!' },
		{ img: tom_electric_bass, caption: 'Tom on electric bass … a break between tracks ..' },
		{ img: jon_wolf_mother, caption: 'Jon on Wolf Mother … rockin’ out!' },
		{
			img: long_days,
			caption: 'Loooong days … feelin’ it but so, so happy to be in the best company!'
		},
		{ img: neils_kit_aerial, caption: 'Neil’s massive kit set up … aerial view!' },
		{
			img: edwin_banjo,
			caption: 'Edwin heads up his own band Auntie, already signed to Chess Club Records'
		},
		// { img: edwin_banjo, caption: 'Edwin – happy with his banjo parts!' },
		{ img: selfies_raie_team, caption: 'Neil on the selfies … a happy Raie team!' },
		{ img: talia_wolf_mother, caption: 'Talia sets up for Wolf Mother …' },
		{ img: happy_with_take, caption: 'Happy with that take Tom? – yep!' },
		{ img: wes_at_desk, caption: 'He ‘de MAN! Wes Maebe at the desk!' },
		{ img: day_four_fulfilled, caption: 'Day four … feelin’ really fulfilled' },
		{ img: tim_on_keys, caption: 'Tim on keys – multi instrumentalist!!!' },
		{ img: day_four_schedule, caption: 'Day four … you DID that schedule Jon!' },
		{ img: talia_tim_strings, caption: 'Talia and Tim on those beautiful strings!' },
		{
			img: heather_accordion,
			caption: 'Heather adding her beautiful accordion to Waltz in the Lemon Light'
		},
		{ img: jon_quieter_track, caption: 'Jon … a quieter track doublin’ up the sounds …' },
		{ img: guide_vocals, caption: 'Guide vocals … gotta be just as good as the finished sound!' }
	];

	// ── RAIE & JON WITH WES @ THE WHEELHOUSE ──────────────────────────────────
	const wheelhouse = [
		{ img: chill_out_corner, caption: 'A beautiful chill out corner at The Wheelhouse' },
		{ img: wiring_up, caption: 'Wirin’ up!' },
		{ img: secret_track, caption: 'Jon puts guitar down on the ‘secret track’ @ The Wheelhouse' },
		{ img: we_done, caption: 'We done!!! … and Happy!' },
		{ img: wes_and_teddy, caption: 'Wes and his fave Teddy get to work @ The Wheelhouse' },
		{ img: en_route_eurostar, caption: 'En route – via Eurostar … we ready!!!' }
	];

	// Normalise the vite-imagetools `as=picture` output ({ sources, img: { src, w, h } })
	// into the same shape as $lib/assets images ({ src, naturalDimensions }) so the
	// existing Picture / Measure / modal code works unchanged.
	const stillRunningWildImages = stillRunningWild.map(({ img, caption }) => ({
		src: img, // { sources, img } — what <Picture meta={...}> expects
		naturalDimensions: { width: img.img.w, height: img.img.h },
		caption
	}));

	const wheelhouseImages = wheelhouse.map(({ img, caption }) => ({
		src: img,
		naturalDimensions: { width: img.img.w, height: img.img.h },
		caption
	}));

	// ── RED BRICK ANGEL ───────────────────────────────────────────────────────
	const redBrickAngelImages = [
		images.dog_carpet,
		images.naz_and_nate_warmin_up,
		images.jill_cumberbatch_mandolin,
		images.louis_chords,
		images.jon_steinway,
		images.string_section_warm_up,
		images.farwell_drinks_day_6,
		images.jon_conducts_strings,
		images.galaxy['tim_gardner-violin-free_now'],
		images.altea_grey,
		images.wes_mics_up_strings,
		images.maria_crystal_girl,
		images.galaxy.chris,
		images.galaxy.wesonator,
		images.galaxy['christiano-bass']
	];

	// Combined order matches the page order, so modal indices line up
	const galleryImages = [...stillRunningWildImages, ...wheelhouseImages, ...redBrickAngelImages];
	const wheelhouseOffset = stillRunningWildImages.length;
	const redBrickAngelOffset = stillRunningWildImages.length + wheelhouseImages.length;
</script>

<script lang="ts">
	let mounted = false;

	onMount(() => {
		updateGlobalFlags.firstPageIsReady();
		mounted = true;
	});

	let imageModalIsOpen = false;
	let imageModalCurrentIndex = 0;

	let imageWidthSRW: number;
	let containerHeightSRW: number;
	let showImagesSRW = false;

	let imageWidthWheelhouse: number;
	let containerHeightWheelhouse: number;
	let showImagesWheelhouse = false;

	let imageWidthRBA: number;
	let containerHeightRBA: number;
	let showImagesRBA = false;

	$: {
		if (imageWidthSRW && containerHeightSRW) {
			setTimeout(() => {
				showImagesSRW = true;
			}, 400);
		}
	}

	$: {
		if (imageWidthWheelhouse && containerHeightWheelhouse) {
			setTimeout(() => {
				showImagesWheelhouse = true;
			}, 400);
		}
	}

	$: {
		if (imageWidthRBA && containerHeightRBA) {
			setTimeout(() => {
				showImagesRBA = true;
			}, 400);
		}
	}
</script>

<!-- ═══════════ STILL RUNNIN’ WILD … @ GMS ═══════════ -->

<VerticalSpacing sizing="1.5" />

{#if mounted}
	<div in:fade>
		<Images.BrickBg.HorizontalThree />
	</div>
{/if}

<VerticalSpacing sizing="half" />

{#if mounted}
	<h2
		class="tracking-widest uppercase text-sm md:text-sm lg:text-base decoration-my-black-50/80 underline-offset-4 text-my-black-200 flex gap-xs items-center"
		in:fade>
		<span class="w-[1.5px] h-[18px] bg-my-black-50/30" />
		<span>Still Runnin’ Wild … @ GMS</span>
	</h2>
{/if}

<VerticalSpacing sizing="2/3" />

{#if showImagesSRW}
	<div class="flex flex-col flex-wrap gap-sm" style:height={`${containerHeightSRW}px`}>
		{#each stillRunningWildImages as image, i}
			<!-- svelte-ignore a11y-click-events-have-key-events -->
			<!-- svelte-ignore a11y-no-static-element-interactions -->
			<div style:width={`${imageWidthSRW}px`} in:fade={{ delay: 200 }}>
				<div
					class={`relative cursor-zoom-in bg-my-black-50/10`}
					style:height={`${
						imageWidthSRW / (image.naturalDimensions.width / image.naturalDimensions.height)
					}px`}
					on:click={() => {
						imageModalCurrentIndex = i;
						imageModalIsOpen = true;
					}}>
					<Picture
						pictureClass="absolute inset-0"
						imageClass={`grayscale w-full h-full hover:grayscale-0`}
						meta={image.src}
						sizes={`${image.naturalDimensions.width}px`}
						alt="" />
				</div>

				{#if image.caption}
					<Caption extraClasses="sm:!mt-xs no-underline !text-my-black-500 sm:!text-base">
						{image.caption}
					</Caption>
				{/if}
			</div>
		{/each}
	</div>

	<p class="mt-sm flex gap-xs items-center">
		<span class="w-[10px] h-[1.2px] bg-my-black-50" />
		<span class="text-sm md:text-base text-my-black-900">
			All studio pics are by Neil Felgate.</span>
	</p>
{/if}

<Measure
	images={stillRunningWildImages}
	bind:imageWidth={imageWidthSRW}
	bind:containerHeight={containerHeightSRW} />

<!-- ═══════════ RAIE & JON WITH WES @ THE WHEELHOUSE … ═══════════ -->

<VerticalSpacing sizing="1.5" />

{#if mounted}
	<div in:fade>
		<Images.BrickBg.HorizontalThree />
	</div>
{/if}

<VerticalSpacing sizing="half" />

{#if mounted}
	<h2
		class="tracking-widest uppercase text-sm md:text-sm lg:text-base decoration-my-black-50/80 underline-offset-4 text-my-black-200 flex gap-xs items-center"
		in:fade>
		<span class="w-[1.5px] h-[18px] bg-my-black-50/30" />
		<span>
			RAIE &amp; JON WITH WES @ THE WHEELHOUSE – STILL RUNNIN” WILD LEAD VOCALS &amp; SOME MORE
			GUITARS
		</span>
	</h2>
{/if}

<VerticalSpacing sizing="2/3" />

{#if showImagesWheelhouse}
	<div class="flex flex-col flex-wrap gap-sm" style:height={`${containerHeightWheelhouse}px`}>
		{#each wheelhouseImages as image, i}
			<!-- svelte-ignore a11y-click-events-have-key-events -->
			<!-- svelte-ignore a11y-no-static-element-interactions -->
			<div style:width={`${imageWidthWheelhouse}px`} in:fade={{ delay: 200 }}>
				<div
					class={`relative cursor-zoom-in bg-my-black-50/10`}
					style:height={`${
						imageWidthWheelhouse / (image.naturalDimensions.width / image.naturalDimensions.height)
					}px`}
					on:click={() => {
						imageModalCurrentIndex = wheelhouseOffset + i;
						imageModalIsOpen = true;
					}}>
					<Picture
						pictureClass="absolute inset-0"
						imageClass={`grayscale w-full h-full hover:grayscale-0`}
						meta={image.src}
						sizes={`${image.naturalDimensions.width}px`}
						alt="" />
				</div>

				{#if image.caption}
					<Caption extraClasses="sm:!mt-xs no-underline !text-my-black-500 sm:!text-base">
						{image.caption}
					</Caption>
				{/if}
			</div>
		{/each}
	</div>
{/if}

<Measure
	images={wheelhouseImages}
	bind:imageWidth={imageWidthWheelhouse}
	bind:containerHeight={containerHeightWheelhouse} />

<!-- ═══════════ RED BRICK ANGEL PIC UPDATE ═══════════ -->

<VerticalSpacing sizing="1.5" />

{#if mounted}
	<div in:fade>
		<Images.BrickBg.HorizontalThree />
	</div>
{/if}

<VerticalSpacing sizing="half" />

{#if mounted}
	<h2
		class="tracking-widest uppercase text-sm md:text-sm lg:text-base decoration-my-black-50/80 underline-offset-4 text-my-black-200 flex gap-xs items-center"
		in:fade>
		<span class="w-[1.5px] h-[18px] bg-my-black-50/30" />
		<span>Red Brick Angel pic update</span>
	</h2>
{/if}

<VerticalSpacing sizing="2/3" />

{#if showImagesRBA}
	<div class="flex flex-col flex-wrap gap-sm" style:height={`${containerHeightRBA}px`}>
		{#each redBrickAngelImages as image, i}
			<!-- svelte-ignore a11y-click-events-have-key-events -->
			<!-- svelte-ignore a11y-no-static-element-interactions -->
			<div style:width={`${imageWidthRBA}px`} in:fade={{ delay: 200 }}>
				<div
					class={`relative cursor-zoom-in bg-my-black-50/10`}
					style:height={`${
						imageWidthRBA / (image.naturalDimensions.width / image.naturalDimensions.height)
					}px`}
					on:click={() => {
						imageModalCurrentIndex = redBrickAngelOffset + i;
						imageModalIsOpen = true;
					}}>
					<Picture
						pictureClass="absolute inset-0"
						imageClass={`grayscale hover:grayscale-0`}
						meta={image.src}
						sizes={`${image.naturalDimensions.width}px`}
						alt="" />
				</div>

				{#if image.caption}
					<Caption extraClasses="sm:!mt-xs no-underline !text-my-black-500 sm:!text-base">
						{image.caption}
					</Caption>
				{/if}
			</div>
		{/each}
	</div>

	<p class="mt-sm flex gap-xs items-center">
		<span class="w-[10px] h-[1.2px] bg-my-black-50" />
		<span class="text-sm md:text-base text-my-black-900">
			Galaxy Studio images by Christiano Tortoioli.</span>
	</p>
{/if}

<Measure
	images={redBrickAngelImages}
	bind:imageWidth={imageWidthRBA}
	bind:containerHeight={containerHeightRBA} />

<ImageGalleryModal
	bind:currentIndex={imageModalCurrentIndex}
	bind:isOpen={imageModalIsOpen}
	images={galleryImages} />
