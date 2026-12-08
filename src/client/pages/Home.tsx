import { Inline, route } from '../document-helpers.tsx';
import {
	PageDescription,
	PageScripts,
	RegisterServiceWorkerScript,
	ScramjetScripts,
} from '../components/HeadScripts.tsx';
import HeadContent from '../components/HeadContent.tsx';
import ProxyPreloads from '../components/ProxyPreloads.tsx';
import Header from '../components/Header.tsx';
import Footer from '../components/Footer.tsx';

export default function Home() {
	return (
		<>
			<div class="accelerator-scene" aria-hidden="true">
				<video autoplay muted loop playsinline poster={route('/assets/img/hero.webp')}>
					<source src={route('/assets/video/accelerator-background.mp4')} type="video/mp4" />
				</video>
				<div class="accelerator-tint"></div>
			</div>
			<nav id="header" class="fullwidth accelerator-header" aria-label="Main navigation">
				<Header />
			</nav>
			<main class="accelerator-home">
				<section class="accelerator-hero" aria-labelledby="accelerator-title">
					<p class="accelerator-kicker">PRIVATE WEB ACCESS</p>
					<h1 id="accelerator-title">Accelerator</h1>
					<p class="accelerator-tagline">Lets Accelerate you into the web</p>
					<div id="pr-sj" class="accelerator-urlbar" role="search">
						<label class="sr-only" for="search-input">Enter a URL or search</label>
						<i class="fas fa-bolt" aria-hidden="true"></i>
						<input id="search-input" type="text" autocomplete="off" spellcheck="false" placeholder="Search or enter a website" />
						<button type="button" class="pr-go2 accelerator-go" aria-label="Accelerate to website">
							<span>Accelerate</span><i class="fas fa-arrow-right" aria-hidden="true"></i>
						</button>
						<ul id="autocomplete"></ul>
					</div>
					<p class="accelerator-note">Powered by Scramjet and Wisp. Use only where you have permission.</p>
				</section>
			</main>
			<footer id="footer" class="fullwidth accelerator-footer"><Footer /></footer>
			<Inline><script src={route('assets/js/card.js', 'inline')} /></Inline>
		</>
	);
}

export function Head() {
	return (
		<>
			<title>Accelerator</title>
			<PageDescription content="Accelerator is a self-hosted web proxy built on InvisiProxy LTS." />
			<ProxyPreloads />
			<HeadContent />
			<ScramjetScripts />
			<RegisterServiceWorkerScript />
			<PageScripts />
			<link rel="manifest" href={route('manifest.json')} />
		</>
	);
}
