'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { dg } from '../format';

const AzzarNotifications = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const [un, setUn] = useState(true);

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <h1 className="st-h1">{t('nt.h1')} </h1>
        <p className="st-sub">{t('nt.sub')}</p>
        <div className="nt-back" />
        <aside className="nt-tray">

 <div className="nt-head"><b><span>{t('notif')}</span> <span className="nt-cnt">{dg(un?3:0, ar)}</span></b><button className="nt-mark" onClick={() => setUn(false)}>{t('markAll')}</button></div>
 <div className="nt-g" data-i18n="gNew">New</div>
 <div className={un?'nt-item un':'nt-item'}>{un?<span className="nt-unbar" />:null}<span className="nt-ic warn"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.4v.2"/></svg></span><div className="nt-tx"><b>{t('i1t')}</b><span>{t('i1b')}</span><span className="nt-row"><button className="nt-act">{t('i1a')}</button><span className="nt-time">{t('i1time')}</span></span></div></div>
 <div className={un?'nt-item un':'nt-item'}>{un?<span className="nt-unbar" />:null}<span className="nt-ic warn"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.4v.2"/></svg></span><div className="nt-tx"><b>{t('i2t')}</b><span>{t('i2b')}</span><span className="nt-row"><button className="nt-act">{t('i2a')}</button><span className="nt-time">{t('i2time')}</span></span></div></div>
 <div className={un?'nt-item un':'nt-item'}>{un?<span className="nt-unbar" />:null}<span className="nt-ic warn2"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.4v.2"/></svg></span><div className="nt-tx"><b>{t('i3t')}</b><span>{t('i3b')}</span><span className="nt-row"><span className="nt-time">{t('i3time')}</span></span></div></div>
 <div className="nt-g" data-i18n="gEarlier">Earlier</div>
 <div className="nt-item"><span className="nt-ic ok"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.3l2.4 2.4 4.6-5.2"/></svg></span><div className="nt-tx"><b>{t('i4t')}</b><span>{t('i4b')}</span><span className="nt-row"><button className="nt-act">{t('i4a')}</button><span className="nt-time">{t('i4time')}</span></span></div></div>
 <div className="nt-item"><span className="nt-ic"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112"/><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round"/><circle className="azz-av-dot" cx="52" cy="172" r="17"/></svg></span></span><div className="nt-tx"><b>{t('i5t')}</b><span>{t('i5b')}</span><span className="nt-row"><span className="nt-time">{t('i5time')}</span></span></div></div>
 <button className="nt-all">{t('viewAll')}</button>

        </aside>
      </div>
    </div>
  );
});

AzzarNotifications.displayName = 'AzzarNotifications';

export default AzzarNotifications;
