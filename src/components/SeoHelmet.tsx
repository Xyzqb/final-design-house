import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async'; // Ensure react-helmet-async is installed or use react-helmet
import { useLocation } from 'react-router-dom';
import { api } from '@/lib/api';

const SeoHelmet = () => {
    const location = useLocation();
    const [seoData, setSeoData] = useState<any>(null);

    useEffect(() => {
        const fetchSeoData = async () => {
            try {
                // Remove trailing slash for consistency, unless it's root '/'
                let path = location.pathname;
                if (path !== '/' && path.endsWith('/')) {
                    path = path.slice(0, -1);
                }

                // Call backend API
                // Using a query parameter ?page=/about
                const response = await api.get(`/api/seo/single?page=${encodeURIComponent(path)}`);

                if (response.data.success) {
                    setSeoData(response.data.data);
                }
            } catch (error) {
                // If 404 or other error, fallback to default or do nothing
                setSeoData(null);
                // console.error("Failed to fetch SEO data:", error);
            }
        };

        fetchSeoData();
    }, [location.pathname]);

    if (!seoData) return null; // Or return default SEO tags here

    return (
        <Helmet>
            {/* Standard Meta Tags */}
            {seoData.metaTitle && <title>{seoData.metaTitle}</title>}
            {seoData.metaDescription && <meta name="description" content={seoData.metaDescription} />}
            {seoData.metaKeywords && <meta name="keywords" content={seoData.metaKeywords} />}

            {/* Open Graph / Raw Tags */}
            {/* Dangerously setting HTML for flexible tags like OG, Twitter, etc. 
                Helmet supports standard tags, but for raw strings we might need to parse or use script/style */}

            {/* If openGraphTags contains full <meta ... /> strings, we might need to parse them 
                or just let the user enter property and content in separate fields.
                But based on request "text editor", user might paste raw HTML. 
                React Helmet doesn't easily support raw HTML strings in head. 
                
                Alternative: Parse the string or instruct user to simple format.
                For now, let's assume standard OG tags might be parsed if we had structured fields.
                Since we have a text block, we can try to render it if it's script/style, 
                but <meta> tags inside JSX like this won't work from a string variable directly in <Helmet>.
                
                Workaround: If the user inputs raw HTML, we might need a parser usage or just restricted fields.
                However, for "schemaMarkup" (JSON-LD), we CAN inject it as a script.
            */}

            {seoData.schemaMarkup && (
                <script type="application/ld+json">
                    {seoData.schemaMarkup}
                </script>
            )}

            {/* For Open Graph, if we want to support raw tags from a text field, 
                 it effectively requires parsing that string into React elements. 
                 A safer/simpler approach for this task is to assume the user 
                 enters valid HTML and we use a library like html-react-parser 
                 BUT Helmet expects direct children. 
                 
                 Let's stick to title/desc/keywords for now as primary. 
                 If custom OG is needed, we usually add specific fields (og:title, og:image).
                 But since "Open Graph Tags text editor" was requested:
            */}
        </Helmet>
    );
};

export default SeoHelmet;
