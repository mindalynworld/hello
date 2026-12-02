<script lang="ts" context="module">
    import * as d3 from 'd3';
    import { base } from "$app/paths";

    function openNav() {
        d3.select("#sidenav").style("width", "250px");
    }

    export function closeNav() {
        d3.select("#sidenav").style("width", "0px");
    }

</script>

<main>
    <div id="sidenav" class="sidenav">
        <button class="closebtn" aria-label="close" on:click={closeNav}>❯</button>
        <a href="{base}/#about">About</a>
        <a href="projects">Porfolio</a>
        <a href="{base}/#resume-explorer">Resume Explorer</a>
    </div>

    <button class="openbtn" aria-label="open" on:click={openNav}>
        <i class="fa-solid fa-bars"></i>
    </button>

</main>

<style>
    :root{
        --contrast-color: var(--primary-color);
        --hover-color: var(--tertiary-text-color);
        --menu-color: var(--secondary-color);
    }

    .sidenav {
        height: 100%;
        width: 0;
        position: fixed;
        z-index: 1;
        top: 0;
        right: 0;
        background-color: var(--menu-color);
        box-shadow: var(--black) -1px 0px 20px;
        opacity: 0.9;
        overflow-x: hidden;
        transition: 0.5s;
        padding-top: 60px;
        z-index: 2;
    }

    .sidenav a {
        padding: 10px 8px 8px 32px;
        text-decoration: none;
        font-size: 18px;
        color: var(--contrast-color);
        display: block;
        transition: 0.3s;
        font-weight: 500;
    }

    .sidenav a:hover {
        font-weight: 700;
    }

    .sidenav .closebtn {
        position: absolute;
        left: 10px;
        color: var(--contrast-color);
    }
    .sidenav .closebtn:hover {
        font-weight: bolder;
    }

    .openbtn {
        position: fixed;
        right: 3vh;
        z-index: 1;
        color: var(--contrast-color);
    }

    button {
        display: flex;
        height: 35px;
        width: 35px;
        justify-content: center;
        flex-direction: column;
        align-items: center;

        background-color: var(--menu-color);
        opacity: 0.9;
        border: none;
        color: var(--white);
        top: 2vh;
        border-radius: 50%;
        cursor: pointer;
        font-size: 30px;
    }

    button:hover {
        color: var(--hover-color);
    }

    .fa-bars {
        font-size: 20px;
    }


</style>