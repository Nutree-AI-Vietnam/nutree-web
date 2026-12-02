import { intlCategoryRoute } from '@/components/blog/intl-blog-routes';

const route = intlCategoryRoute();

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
