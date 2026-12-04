import { SitePageWebView } from '@/components/SitePageWebView';
import { config } from '@/constants/config';

export default function ChurchCenterHomeScreen() {
  return <SitePageWebView url={config.churchCenterUrl} title="Church Center" />;
}
