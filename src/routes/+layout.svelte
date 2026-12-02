<script lang="ts">
	import '../app.css';
	import ButtonGroup from '$lib/Components/ButtonGroup.svelte';
	import { afterNavigate, goto } from "$app/navigation";
	import Logo from '$lib/Components/Logo.svelte';
	import { handleNavigate } from '$lib/Helpers/helpers';
	// import { page } from '$app/state';
	import Sidenav, { closeNav } from "$lib/Components/Sidenav.svelte";
	import { onMount } from "svelte";
	import * as d3 from 'd3';

	let { children } = $props();

	const pages: string[] = ['about', 'projects']

	let selectedOption = $state(pages[0]);

	// $effect(() => handleNavigate(selectedOption))

	// afterNavigate((navigation) => {
	// 	selectedOption = navigation.to?.route.id ? navigation.to?.route.id.slice(1) : "about";
	// })

	function handleClick() {
        closeNav();
    }

    onMount(() => {
        d3.select(".body").on("click", handleClick);
    }); 

</script>

<main>
	<Sidenav></Sidenav>

	<div class="body">
		<div class="header" id="header"> 
			<div class="title">
				<button class="home-btn" aria-label="home" onclick={() => handleNavigate("home")}>
					<Logo></Logo>
				</button>
				<div>
					<p class="tagline">social impact at the intersection of data, art, & education</p>
					<p class="contact">
						<a href="mailto:mindylynnng@gmail.com">mindylynnng@gmail.com</a>&nbsp;//&nbsp;<a href="https://www.linkedin.com/in/mindylynnng/">LinkedIn</a>
					</p>
				</div>
			</div>
			<!-- <nav>
				<ButtonGroup bind:selectedOption={selectedOption} options={pages} onClick={handleNavigate}></ButtonGroup>
			</nav> -->
		</div>

	{@render children()}
	</div>
</main>

<style>
	.header {
		background-color: var(--secondary-color);
		color: var(--primary-color);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-evenly;
		padding: 1rem;

		/* @media (max-width: 480px) {
			height: 15rem;
			flex-direction: column;
		} */
	}

	.home-btn {
		background: none;
		border: none;
		cursor: pointer;
	}

	.title {
		display: flex;
		flex-direction: column;
		align-items: center;

		.contact, .tagline {
			justify-content: center;
        	display: flex;
			margin: 1rem;
			text-align: center;
			
			a {
				color: var(--primary-color);
			}
		}

		.tagline {
			font-weight: 600;
			font-size: 16px;
		}

		.contact {
			font-weight: 400;
			font-size: 14px;
		}
	}
</style>