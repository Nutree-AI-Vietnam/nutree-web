import { intlPostRoute } from '@/components/blog/intl-blog-routes';

const route = intlPostRoute();

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
