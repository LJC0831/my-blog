import api from './api'

export const SitemapSearch = async () => {
    try {
        const response = await fetch(`${api}/api/blog/SitemapAll`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching sitemap data:', error);
        return [];
    }
};

export const RSSSearch = async () => {
    try {
        const response = await fetch(`${api}/api/blog/RSSAll`);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching RSS data:', error);
        return [];
    }
};
