import { Injectable } from '@angular/core';
import { Student, TimelineItem } from './student';

/**
 * Placeholder timeline template.
 *
 * These entries are intentionally generic so every student shares the same
 * starting structure. Replace the values below (or in the individual student
 * objects) with the real education / career history for each person.
 */
function placeholderTimeline(): TimelineItem[] {
  return [
    {
      year: 'Batch start',
      title: 'Admitted to BSSE',
      place: 'Institute of Information Technology, University of Dhaka',
      description:
        'Joined the BSSE-11 batch for the B.Sc. in Software Engineering program.',
      type: 'study',
      current: false,
    },
    {
      year: 'Batch end',
      title: 'Graduated — B.Sc. in Software Engineering',
      place: 'Institute of Information Technology, University of Dhaka',
      description: 'Completed undergraduate studies with the BSSE-11 batch.',
      type: 'study',
      current: false,
    },
    {
      year: 'Present',
      title: 'Current job or study',
      place: 'Add your company / university here',
      description:
        'Placeholder entry — edit this in src/app/student.service.ts to show your current role or degree.',
      type: 'work',
      current: true,
    },
  ];
}

type RawStudent = {
  roll: string;
  name: string;
  facebook?: string;
  github?: string;
  linkedin?: string;
  timeline?: TimelineItem[];
};

const ROSTER: RawStudent[] = [
  { roll: '1101', name: 'Mohsin Ibna Amin', facebook: 'mohsin.amin.75098', github: 'MohsinIAmin', linkedin: 'mohsin-i-amin-1547331a6' },
  { roll: '1102', name: 'Fahim Morshed', facebook: 'fahim.morshed.503', github: 'Fm-man', linkedin: 'fahim-morshed-b182b0198' },
  { roll: '1103', name: 'M. Mahtab Hossain Jhalok', facebook: 'mahtab.hossain.58367', github: 'Mahtabhj', linkedin: 'mahtab-uddin-ahmed-6b543138' },
  { roll: '1104', name: 'Md Siam', github: 'Md-Siam07' },
  { roll: '1105', name: 'Md Fahad Hossain', github: 'FahadHossain9' },
  { roll: '1106', name: 'Hasnain Iqbal' },
  { roll: '1107', name: 'Samiha Tahsin Noshin' },
  { roll: '1108', name: 'Nazmus Sakib Ahmed' },
  { roll: '1109', name: 'Abu Jafar Saifullah Mahin', facebook: 'jafarmahin107', github: 'jaf107', linkedin: 'abu-jafar-saifullah' },
  { roll: '1110', name: 'Mushfiqur Rahman Chowdhury' },
  { roll: '1111', name: 'Kazi Muktadir Ahmed' },
  { roll: '1112', name: 'Md. Arif Hasan' },
  { roll: '1113', name: 'Md. Inzamam-Ul Haque Sobuz' },
  { roll: '1114', name: 'Mustahid Hasan Sakib', facebook: 'mustahidhasan.sakib', github: 'musta55', linkedin: 'mustahid-hasan-042241225' },
  { roll: '1115', name: 'Jitesh Sureka' },
  { roll: '1116', name: 'Md Muktar Hosen', facebook: 'mdmuktarhosen.mridha', github: 'Muktar16', linkedin: 'md-muktar-hosen-46681320b' },
  { roll: '1117', name: 'Raisul Islam Rahat' },
  { roll: '1118', name: 'Khairul Alam', facebook: 'Khairul.Alam82', github: 'meKhairul', linkedin: 'khairul-alam-1bb989181' },
  { roll: '1119', name: 'Md. Jubaer Hossain' },
  { roll: '1120', name: 'Lutfar Alif' },
  { roll: '1121', name: 'Piash Mahmud' },
  { roll: '1122', name: 'Saad Sakib Noor' },
  { roll: '1123', name: 'Shartaz Sajid Nahid' },
  { roll: '1124', name: 'Ashraful Islam Shanto Sikder', facebook: 'ashrafislam.s', github: 'SIkderash', linkedin: 'ashraul-islam-51998a194' },
  { roll: '1125', name: 'Shafiq-us Saleheen' },
  { roll: '1126', name: 'Dardaul Hoque' },
  { roll: '1127', name: 'Tahmeed Mahbub' },
  { roll: '1128', name: 'Tasmia Zerin' },
  { roll: '1129', name: 'Md. RakibTrofder', facebook: 'mdrakibtrofder', github: 'rakib3004', linkedin: 'rakib-iit' },
  { roll: '1130', name: 'Mushfiqur Rahman' },
  { roll: '1131', name: 'Ahmed Adnan' },
  { roll: '1132', name: 'Proma Chowdhury' },
];

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  constructor() {}

  private readonly students: Student[] = ROSTER.map((raw) => ({
    roll: raw.roll,
    name: raw.name,
    image: `assets/bsse11img/bsse${raw.roll}.jpg`,
    tagline: 'Software Engineering Graduate',
    institution: 'Institute of Information Technology, University of Dhaka',
    facebook: raw.facebook ?? '',
    github: raw.github ?? '',
    linkedin: raw.linkedin ?? '',
    timeline: raw.timeline ?? placeholderTimeline(),
  }));

  getStudents(): Student[] {
    return this.students;
  }
}
