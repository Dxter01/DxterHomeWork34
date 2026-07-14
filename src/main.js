import './styles/style.scss';
import sum from 'lodash/sum'
console.log(sum([1, 2, 3, 4, 5]))

import track from './music/Gustavo Santaolalla - The Last of Us Main Theme  The Last of Us Video Game Soundtrack.mp3';

const audio = new Audio(track);
audio.loop = true;

const logoButton = document.querySelector('.header__logo-button');
let isPlaying = false;

logoButton.addEventListener('click', () => {
    isPlaying ? audio.pause() : audio.play();
    isPlaying = !isPlaying;
    logoButton.classList.toggle('playing', isPlaying);
});

import logo from './images/logo.png';
document.querySelector('.header__logo').src = logo;


new HtmlWebpackPlugin({
    template: './index.html',
    favicon: './src/images/logo.png'
});
