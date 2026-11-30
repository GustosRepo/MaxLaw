import Link from 'next/link';
import type { CaseTopic } from '../../lib/constants';

export default function CaseTopicLink({ topic, className }: { topic: CaseTopic; className: string }) {
  return (
    <Link href={topic.href || '/contact'} className={className}>
      {topic.href ? topic.label : `${topic.label} (consultation)`}
    </Link>
  );
}
