"use strict";"require view";"require ui";"require 7dollar.common as td";const T=td.T,icon=td.icon,esc=td.esc;return view.extend({load(){return td.active?td.loadMenu():(location.replace(L.url("admin/services")),new Promise(()=>{}))},render(e){const a=td.flatten(e).filter(t=>t.group=="apps"&&t.path!="admin/apps"),l={services:T("服务","Service","Сервис"),vpn:"VPN",nas:T("存储","Storage","Хранилище"),docker:T("容器","Container","Контейнер"),statistics:T("统计","Statistics","Статистика")},d=a.map((t,i)=>{const n=l[t.path.split("/")[1]]||T("插件","Plugin","Плагин");return`<a class="td-app-t" href="${L.url(t.path)}" style="animation-delay:${Math.min(i,10)*30}ms"><div class="td-av">${icon(td.appIcon(t.path))}</div><div><b>${esc(t.title)}</b><small>${esc(n)}</small></div></a>`}).join(""),s=td.software(e);return td.html(`<div class="td-appsview">
			<div class="td-head"><div>
				<p class="td-eyebrow">${esc(T("应用","Apps","Приложения"))}</p>
				<h1 class="td-serif">${esc(T("已安装的应用","Installed apps","Установленные приложения"))}</h1>
				<p class="td-sub">${esc(a.length?T(`共 ${a.length} 个`,`${a.length} installed`,`установлено ${a.length}`):T("还没有安装插件。","No plugins installed yet.","Плагины ещё не установлены."))}</p>
			</div></div>
			<div class="td-apps">${d}
				${s?`<a class="td-app-t add" href="${L.url("admin/"+s)}"><div class="td-av">${icon("plus")}</div><div><b style="color:var(--ink-2)">${esc(T("安装更多应用","Get more apps","Установить приложения"))}</b><small>${esc(T("前往软件包","Open Software","Открыть «Пакеты»"))}</small></div></a>`:""}
			</div>
		</div>`)},handleSave:null,handleSaveApply:null,handleReset:null});
