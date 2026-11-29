import type { BirthFormState } from '@/components/BirthForm';
import type { BirthInfo } from './types';
import { PROVINCES } from './cities';
import { calculateTrueSolarTime } from './true-solar-time';

/** Kinh độ chuẩn của Thủ đô Hà Nội (làm mốc mặc định) */
export const DEFAULT_LONGITUDE = 105.85;

/**
 * Tính chi của giờ sinh dựa trên Chân Thái Dương Thời theo chuẩn kinh tuyến Việt Nam (105°E)
 * và Phương trình thời gian (EoT).
 */
export function calcTrueSolarBranch(
  clockHour: number,
  clockMinute: number,
  longitude: number,
  clockSecond = 0,
): number {
  const result = calculateTrueSolarTime({
    year: 2000,
    month: 1,
    day: 1,
    clockHour,
    clockMinute,
    clockSecond,
    longitude,
    utcOffsetMinutes: 420,
  });
  return result.branch;
}

/**
 * Chuyển đổi trạng thái biểu mẫu BirthFormState → BirthInfo
 *
 * Quy tắc giờ Tý (Hệ phái chuẩn truyền thống):
 * · 23:00-23:59 = Giờ Tý muộn, tính theo NGÀY HÔM SAU (ngày +1)
 * · 00:00-00:59 = Giờ Tý sớm, tính theo NGÀY HIỆN TẠI
 *
 * Phép đổi ngày được xác định chính xác theo Chân Thái Dương Thời (đã tính độ lệch kinh độ và EoT).
 */
export { formToBirthInfo, solarPreview, birthFormProblem } from './birth-form-utils';
import { birthFormProblem } from './birth-form-utils';
export function uncertainBirthOptions(form:BirthFormState):BirthInfo[]{
  if(!form.unknownTime||birthFormProblem(form))throw new RangeError('Thiếu thông tin sinh.');
  return Array.from({length:12},(_,hour)=>({year:Number(form.year),month:Number(form.month),day:Number(form.day),hour,gender:form.gender,name:form.name||undefined,province:form.province,city:form.city,longitude:form.longitude,longitudeReferenceId:form.longitudeReferenceId,assumedHour:true}));
}

/** BirthFormState → URLSearchParams (lưu thông tin trên URL) */
export function formToSearchParams(form: BirthFormState): URLSearchParams {
  const p = new URLSearchParams();
  if (form.name) p.set('n', form.name);
  p.set('y', form.year);
  p.set('m', form.month);
  p.set('d', form.day);
  if (form.unknownTime) {
    p.set('u', '1');
  } else {
    p.set('h', form.clockHour);
    p.set('mi', form.clockMinute);
    if (form.clockSecond && form.clockSecond !== '0') {
      p.set('s', form.clockSecond);
    }
  }
  if (form.province) p.set('p', form.province);
  if (form.city) p.set('c', form.city);
  if (Number.isFinite(form.longitude)) {
    p.set('lo', String(form.longitude));
  }
  if(form.longitudeReferenceId)p.set('lr',String(form.longitudeReferenceId));
  if(form.trueSolar===false)p.set('ts','0');
  if(form.lateZishi==='current-day')p.set('zi','same');
  if(form.utcOffsetMinutes!==undefined)p.set('tz',String(form.utcOffsetMinutes));
  if(form.historicalRegion)p.set('hr',form.historicalRegion);
  p.set('g', form.gender === 'male' ? 'm' : 'f');
  return p;
}

/** URLSearchParams → Partial<BirthFormState> */
export function searchParamsToForm(params: URLSearchParams): Partial<BirthFormState> | null {
  const year = params.get('y');
  const month = params.get('m');
  const day = params.get('d');
  if (!year || !month || !day) return null;
  const province=params.get('p')||'',city=params.get('c')||'';
  const known=PROVINCES.find(p=>p.name===province)?.cities.find(c=>c.name===city)?.longitude;
  const longitudeParam=params.get('lo');
  return {
    name: params.get('n') || '',
    year,
    month,
    day,
    unknownTime: params.get('u') === '1',
    clockHour: params.get('h') || '',
    clockMinute: params.get('mi') || '',
    clockSecond: params.get('s') || '0',
    province: params.get('p') || '',
    city: params.get('c') || '',
    longitude: longitudeParam!==null&&longitudeParam.trim()!==''?Number(longitudeParam):known??NaN,
    longitudeReferenceId:params.has('lr')&&Number.isSafeInteger(Number(params.get('lr')))&&Number(params.get('lr'))>0?Number(params.get('lr')):undefined,
    historicalRegion:params.get('hr')==='north'?'north':params.get('hr')==='south'?'south':undefined,
    trueSolar:params.get('ts')!=='0',
    lateZishi:params.get('zi')==='same'?'current-day':'next-day',
    utcOffsetMinutes:params.has('tz')?Number(params.get('tz')):undefined,
    gender: params.get('g') === 'f' ? 'female' : 'male',
  };
}
