import type { ProjectText } from '../types';
import { customerIdentityDelivery } from './customer-identity-delivery';
import { deduplication } from './deduplication';
import { pdfToolkit } from './pdf-toolkit';
import { retailPosIngestion } from './retail-pos-ingestion';
import { validation } from './validation';

export const projects = {
  'deduplication': deduplication,
  'validation': validation,
  'customer-identity-delivery': customerIdentityDelivery,
  'retail-pos-ingestion': retailPosIngestion,
  'pdf-toolkit': pdfToolkit,
} satisfies Record<string, ProjectText>;

export type Slug = keyof typeof projects;
