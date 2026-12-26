export type TimelineType = 'study' | 'work';

export class TimelineItem {
  year = '';
  title = '';
  place = '';
  description = '';
  type: TimelineType = 'study';
  current = false;
}

export class Student {
  roll = '';
  name = '';
  image = '';
  tagline = '';
  institution = '';
  facebook = '';
  github = '';
  linkedin = '';
  timeline: TimelineItem[] = [];
}
