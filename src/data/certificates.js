// Ganti data contoh ini dengan sertifikat milikmu.
// Gambar di src/assets perlu di-import seperti di bawah agar ikut diproses Vite.
import webdev from '../assets/projects/achieve-webdev.webp';
import typeScript from '../assets/projects/achieve-ts.webp.webp';
import frontend from '../assets/projects/fe-angular.webp';
import ccse from '../assets/projects/CCSE_Adipraja.webp';

export const certificates = [
    {
        id: 'Intro to Software Engineering',
        title: 'Intro to Software Engineering',
        issuer: 'RevoU',
        date: '2026',
        image: ccse,
        credentialUrl: '',
        skills: ['Software Engineering'],
    },
    {
        id: 'Web-development',
        title: 'Web-Development',
        issuer: 'SOLOLEARN',
        date: '2026',
        image: webdev,
        credentialUrl: '',
        skills: ['HTML', 'CSS', 'JavaScript'],
    },
    {
        id: 'Front-end',
        title: 'Front-end for Beginners',
        issuer: 'SOLOLEARN',
        date: '2026',
        image: frontend,
        credentialUrl: '',
        skills: ['TypeScript', 'Angular'],
    },
    {
        id: 'TypeScript for Beginners',
        title: 'TypeScript for Beginners: Code in the AI Era',
        issuer: 'SOLOLEARN',
        date: '2026',
        image: typeScript,
        credentialUrl: '',
        skills: ['TypeScript'],
    },


];
