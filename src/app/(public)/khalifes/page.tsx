import { KhalifesHero } from '@/components/khalifes';
import { KhalifesGrid } from '@/components/khalifes';
import { KhalifesTimeline } from '@/components/khalifes';

export default function KhalifesPage() {
    return (
        <div className="min-h-screen">
            <KhalifesHero />
            <KhalifesGrid />
            <KhalifesTimeline />
        </div>
    );
}
