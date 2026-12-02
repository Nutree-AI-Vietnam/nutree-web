import { intlCategoryNumberedRoute } from '@/components/blog/intl-blog-routes';

const route = intlCategoryNumberedRoute();

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
