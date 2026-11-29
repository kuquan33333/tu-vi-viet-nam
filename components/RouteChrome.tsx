'use client';
import {usePathname} from 'next/navigation';
import type {ReactNode} from 'react';
import dynamic from 'next/dynamic';
const Header=dynamic(()=>import('./ui/Header'));
const BottomTabBar=dynamic(()=>import('./ui/BottomTabBar'));
import Breadcrumb from './Breadcrumb';

const crumbLabels:Record<string,string>={
 '/chart':'Lập lá số','/lich-van-nien':'Lịch Vạn Niên','/thien-ky':'Thiên Kỷ','/dia-ky':'Địa Kỷ','/nhan-ky':'Nhân Kỷ','/hop-ban':'Hợp bàn','/ho-so':'Hồ sơ','/cong-cu':'Công cụ','/knowledge':'Kho kiến thức','/nhan-tuong':'Nhân Tướng Học','/preview':'Xem trước'
};

export default function RouteChrome({children,footer}:{children:ReactNode;footer:ReactNode}){
 const path=(usePathname()||'/').replace(/\/$/,'')||'/';
 return <>
  <a className="skip-link" href="#main-content">Bỏ qua điều hướng</a>
  <Header path={path}/>
  <div id="main-content" className={'app-content'+(path==='/'?' ui-home':' ui-subpage')} tabIndex={-1}>
   {crumbLabels[path]&&<Breadcrumb items={[{label:crumbLabels[path],href:path}]}/>}
   {children}
  </div>
  {footer}
  <BottomTabBar path={path}/>
 </>;
}
