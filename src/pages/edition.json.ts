import {edition} from '../../scripts/edition.mjs';
import {dataset} from '../../scripts/dataset.mjs';
import snapshot from '../../public/observations.json';

export const GET=()=>Response.json({
  edition:edition(), dataset:dataset().version, checkedAt:snapshot.checked_at
});
