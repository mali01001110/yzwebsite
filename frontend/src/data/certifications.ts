import cs50xScan from '../assets/cert1.webp'
import cs50pScan from '../assets/cert2.webp'
import cnfdiScan from '../assets/cert-placeholder.webp'
import baccalaureateScan from '../assets/education1.webp'
import lawScan from '../assets/education2.webp'

/**
 * Credentials, with the scans that back them. Titles are the exact wording of
 * the previous site (and of the certificates themselves). The CNFDI scan keeps
 * its historical filename `cert-placeholder`, but it is the real document.
 */
export type Credential = {
  id: string
  code: string
  title: string
  description: string
  issuer: string
  year: string
  scan: string
}

export const CERTIFICATIONS: readonly Credential[] = [
  {
    id: 'cs50x',
    code: 'CS50X',
    title: 'CS50’s Introduction to Computer Science',
    description: 'Certificate Of Completion For CS50x',
    issuer: 'Harvard Online',
    year: '2026',
    scan: cs50xScan,
  },
  {
    id: 'cs50p',
    code: 'CS50P',
    title: 'CS50’s Introduction to Programming with Python',
    description: 'Certificate Of Completion For CS50P',
    issuer: 'Harvard Online',
    year: '2026',
    scan: cs50pScan,
  },
  {
    id: 'cnfdi',
    code: 'CNFDI',
    title: 'Information Security Certificate',
    description: 'Professional training certificate in cybersecurity',
    issuer: 'CNFDI',
    year: '2024',
    scan: cnfdiScan,
  },
]

export const EDUCATION: readonly Credential[] = [
  {
    id: 'law',
    code: 'LAW',
    title: 'Undergraduate Degree',
    description: 'Undergaduate Degree In Law',
    issuer: 'UA',
    year: '2010',
    scan: lawScan,
  },
  {
    id: 'bac',
    code: 'BAC',
    title: 'Baccalaureate Diploma',
    description: 'Baccalaureate In Litterature',
    issuer: 'CSM Cocody',
    year: '2007',
    scan: baccalaureateScan,
  },
]
