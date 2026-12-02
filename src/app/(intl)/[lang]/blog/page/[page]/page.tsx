import { intlBlogNumberedRoute } from '@/components/blog/intl-blog-routes';

const route = intlBlogNumberedRoute();

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
