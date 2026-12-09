import { Routes, RoutesEnum } from '#lib/routing.js';
import { DEFAULT_LANG, LangEnum } from '#models/langs.enum.js';
import { createContext } from 'svelte';
import { I18n } from 'sveltekit-i18n';

import type { Config } from 'sveltekit-i18n';

export const config: Config = {
	fallbackLocale: DEFAULT_LANG,
	loaders: [
		{
			locale: LangEnum.fr_FR,
			namespace: 'common',
			loader: async () => (await import('./fr/common.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'common',
			loader: async () => (await import('./en/common.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'error',
			loader: async () => (await import('./fr/error.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'error',
			loader: async () => (await import('./en/error.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'home',
			routes: ['', '/'],
			loader: async () => (await import('./fr/home.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'home',
			routes: ['', '/'],
			loader: async () => (await import('./en/home.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'about',
			routes: [
				Routes[RoutesEnum.About],
				Routes[RoutesEnum.AboutPersonalInfo],
				Routes[RoutesEnum.AboutPersonalInfoBio],
				Routes[RoutesEnum.AboutPersonalInfoBioLookingFor],
				Routes[RoutesEnum.AboutPersonalInfoEducation],
				Routes[RoutesEnum.AboutPersonalInfoEducationSchools],
				Routes[RoutesEnum.AboutPersonalInfoEducationProjects],
				Routes[RoutesEnum.AboutPersonalInfoHobbies],
				Routes[RoutesEnum.AboutProfessionalInfo],
				Routes[RoutesEnum.AboutProfessionalInfoSkills],
				Routes[RoutesEnum.AboutProfessionalInfoLanguages],
				Routes[RoutesEnum.AboutProfessionalInfoExperiences]
			],
			loader: async () => (await import('./fr/about.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'about',
			routes: [
				Routes[RoutesEnum.About],
				Routes[RoutesEnum.AboutPersonalInfo],
				Routes[RoutesEnum.AboutPersonalInfoBio],
				Routes[RoutesEnum.AboutPersonalInfoBioLookingFor],
				Routes[RoutesEnum.AboutPersonalInfoEducation],
				Routes[RoutesEnum.AboutPersonalInfoEducationSchools],
				Routes[RoutesEnum.AboutPersonalInfoEducationProjects],
				Routes[RoutesEnum.AboutPersonalInfoHobbies],
				Routes[RoutesEnum.AboutProfessionalInfo],
				Routes[RoutesEnum.AboutProfessionalInfoSkills],
				Routes[RoutesEnum.AboutProfessionalInfoLanguages],
				Routes[RoutesEnum.AboutProfessionalInfoExperiences]
			],
			loader: async () => (await import('./en/about.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'bio',
			routes: [Routes[RoutesEnum.AboutPersonalInfoBio]],
			loader: async () => (await import('./fr/bio.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'bio',
			routes: [Routes[RoutesEnum.AboutPersonalInfoBio]],
			loader: async () => (await import('./en/bio.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'looking-for',
			routes: [Routes[RoutesEnum.AboutPersonalInfoBioLookingFor]],
			loader: async () => (await import('./fr/looking-for.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'looking-for',
			routes: [Routes[RoutesEnum.AboutPersonalInfoBioLookingFor]],
			loader: async () => (await import('./en/looking-for.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'schools',
			routes: [Routes[RoutesEnum.AboutPersonalInfoEducationSchools]],
			loader: async () => (await import('./fr/schools.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'schools',
			routes: [Routes[RoutesEnum.AboutPersonalInfoEducationSchools]],
			loader: async () => (await import('./en/schools.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'education-projects',
			routes: [Routes[RoutesEnum.AboutPersonalInfoEducationProjects]],
			loader: async () => (await import('./fr/education-projects.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'education-projects',
			routes: [Routes[RoutesEnum.AboutPersonalInfoEducationProjects]],
			loader: async () => (await import('./en/education-projects.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'contact',
			routes: [Routes[RoutesEnum.Contact]],
			loader: async () => (await import('./fr/contact.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'contact',
			routes: [Routes[RoutesEnum.Contact]],
			loader: async () => (await import('./en/contact.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'projects',
			routes: [Routes[RoutesEnum.Projects]],
			loader: async () => (await import('./fr/projects.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'projects',
			routes: [Routes[RoutesEnum.Projects]],
			loader: async () => (await import('./en/projects.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'skills',
			routes: [Routes[RoutesEnum.AboutProfessionalInfoSkills]],
			loader: async () => (await import('./fr/skills.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'skills',
			routes: [Routes[RoutesEnum.AboutProfessionalInfoSkills]],
			loader: async () => (await import('./en/skills.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'languages',
			routes: [Routes[RoutesEnum.AboutProfessionalInfoLanguages]],
			loader: async () => (await import('./fr/languages.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'languages',
			routes: [Routes[RoutesEnum.AboutProfessionalInfoLanguages]],
			loader: async () => (await import('./en/languages.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'hobbies',
			routes: [Routes[RoutesEnum.AboutPersonalInfoHobbies]],
			loader: async () => (await import('./fr/hobbies.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'hobbies',
			routes: [Routes[RoutesEnum.AboutPersonalInfoHobbies]],
			loader: async () => (await import('./en/hobbies.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'experiences',
			routes: [Routes[RoutesEnum.AboutProfessionalInfoExperiences]],
			loader: async () => (await import('./fr/experiences.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'experiences',
			routes: [Routes[RoutesEnum.AboutProfessionalInfoExperiences]],
			loader: async () => (await import('./en/experiences.json')).default
		},
		{
			locale: LangEnum.fr_FR,
			namespace: 'legals-mentions',
			routes: [Routes[RoutesEnum.LegalsMentions]],
			loader: async () => (await import('./fr/legals-mentions.json')).default
		},
		{
			locale: LangEnum.en_GB,
			namespace: 'legals-mentions',
			routes: [Routes[RoutesEnum.LegalsMentions]],
			loader: async () => (await import('./en/legals-mentions.json')).default
		}
	]
};

export const defaultLocale = LangEnum.fr_FR;

export const createI18n = () => new I18n(config);

export type AppI18n = ReturnType<typeof createI18n>;

export const [getI18n, setI18n] = createContext<AppI18n>();
