//game.import( name:"千幻聆音"
//提示：本扩展源代码基于GPL协议向无名杀社区开放，欢迎大家借鉴和参考代码。
//import { VERSION } from './version.js'
// @ts-ignore
import { lib, get, _status, ui, game, ai } from "./extension/noname.js";
import { CONFIG } from "./extension/config.js";
import { CONTENT } from "./extension/content.js";
import { PRECONTENT } from "./extension/precontent.js";
import {element} from "./utils/element.js"
// [v2融合] 皮肤切换：核心对象与初始化引导
import { createSkinSwitchCore } from "./js/core/skin-switch-core.js";
import { piqiePrecontent, piqieContent } from "./js/piqie-bootstrap.js";
import { createExtensionConfig as createPiqieConfig } from "./js/config/extension-config.js";

// [v2融合] 顶层立即创建 window.skinSwitch（皮切原本在入口顶层创建，
// 千幻 content.js 依赖它，必须在千幻逻辑执行前就绪）
// @ts-ignore
if (!window.skinSwitch) window.skinSwitch = createSkinSwitchCore(lib, game, ui, get);
// @ts-ignore
lib.element.player.qhhhh_old_$init = lib.element.player.$init;
// @ts-ignore
lib.element.player.qh_old_$init = function (character, character2) {
  //笨方法，重新把十周年ui被复写的逻辑写回来。。。。。。。
	this.doubleAvatar = (character2 && lib.character[character2]) !== undefined;

	// othersOff样式下检查武将原画
	if (lib.config.extension_十周年UI_newDecadeStyle === "othersOff") {
		if (this.checkAndAddExperienceSuffix) {
			this.checkAndAddExperienceSuffix(character);
			if (character2) this.checkAndAddExperienceSuffix(character2, true);
		}
	}
	// 边框等级
	const borderLevel = lib.config.extension_十周年UI_borderLevel;
	if (borderLevel === "random") {
		// 主玩家永远five，其他玩家随机
		if (this === game.me) {
			this.dataset.borderLevel = "five";
		} else {
			/** @type {string[]} */
			const levels = ["one", "two", "three", "four", "five"];
			this.dataset.borderLevel = levels[Math.floor(Math.random() * levels.length)];
		}
	} else {
		delete this.dataset.borderLevel;
	}
	// 手牌可见功能
	if (!this.node.showCards) {
		const player = this;
		player.node.showCards = element.create("handdisplays", player);
		player.node.showCards.hide();

		const rect = player.getBoundingClientRect();
    console.log("player",player,rect)
		const winWidth = window.innerWidth || document.documentElement.clientWidth;
		const showCards = player.node.showCards;
		/** @type {number} */
		const offset = 10;
		const isBabysha = lib.config.extension_十周年UI_newDecadeStyle === "babysha";
		if ((isBabysha && rect.left < winWidth / 2) || (!isBabysha && rect.left >= winWidth / 2)) {
			showCards.style.left = "";
			showCards.style.right = player.offsetWidth + offset + "px";
		} else {
			showCards.style.left = player.offsetWidth + offset + "px";
			showCards.style.right = "";
		}
		showCards.style.top = "90px";

		player.node.showCards.onclick = function () {
			const cards = player.getCards("h", c => get.is.shownCard(c) || player.isUnderControl(true) || game.me?.hasSkillTag("viewHandcard", null, player, true));
			if (cards.length > 0) {
				const popup = ui.create.div(".popup-container", ui.window);
				const handdisplay = ui.create.dialog(get.translation(player) + "的手牌", cards);
				handdisplay.static = true;
				popup.addEventListener("click", () => {
					popup.delete();
					handdisplay.close();
					handdisplay.delete();
				});
			}
		};

		["handcards1", "handcards2"].forEach(zone => {
			const observer = new MutationObserver(mutations => {
				for (const m of mutations) {
					if (m.type === "childList" && (m.addedNodes.length || m.removedNodes.length)) {
						player.decadeUI_updateShowCards();
						break;
					}
				}
			});
			observer.observe(player.node[zone], { childList: true });
		});
	}

	// 十周年角标
	if (window.decadeModule?.prefixMark) {
		window.decadeModule.prefixMark.showPrefixMark(character, this);
		if (character2 && this.doubleAvatar) {
			window.decadeModule.prefixMark.showPrefixMark(character2, this);
		}
	}
	if (this._addPrefixSeparator) {
		this._addPrefixSeparator(this.node.name, character);
		if (this.doubleAvatar && this.node.name2) this._addPrefixSeparator(this.node.name2, character2);
	}

	// 座位号节点
	if (!this.node.seat) {
		this.node.seat = element.create("seat", this);
	}
  console.log("qhhhh_old_$init",this.decadeUI_updateShowCards)
	if (this.decadeUI_updateShowCards) {
		this.decadeUI_updateShowCards();
	}

	return lib.element.player.qhhhh_old_$init.apply(this, arguments);
};
// lib.element.player.qh_old_$init = lib.element.player.$init;

lib.element.player.qh_old_init = lib.element.player.init;
// @ts-ignore
lib.element.player.qh_old_uninit = lib.element.player.uninit;
// @ts-ignore
lib.element.player.qh_old_$uninit = lib.element.player.$uninit;

// @ts-ignore
if (!window.qhlyUI) window.qhlyUI = {};
// @ts-ignore
window.qhlyUI.assets = {
	huanpifu: {
		name: "../../../千幻聆音/assets/huanpifu",
	},
	pinzhi: {
		name: "../../../千幻聆音/assets/SF_pifu_pinzhiUI",
	},
	huanfu: {
		name: "../../../千幻聆音/assets/huanfu",
	},
};
//出框调整
//皮切用自己函数播放出框
//getSkinFile,setOriginSkin,syncChange

let mainPackageFunc = async function () {
	const extensionInfo = await lib.init.promises.json(`${lib.assetURL}extension/千幻聆音/info.json`);
	// [v2融合] 合并配置项：千幻聆音原有配置在前，随后用一条蓝色分割标题隔开，
	// 再放「皮肤切换」内置功能的配置项。所有 configKey 前缀已统一为 extension_千幻聆音_，零冲突。
	// 默认恒走皮肤切换，配置面板不再提供“启用皮肤切换功能”开关。
	const mergedConfig = Object.assign(
		{},
		CONFIG,
		{
			"qhly_piqie_divider": {
				"name": "<font size='5' color='blue'>皮肤切换设置（内置，默认启用）</font>",
				"clear": true,
			},
		},
		createPiqieConfig(lib, game, window.skinSwitch)
	);

	// [v2融合] 默认恒走皮肤切换：无条件装配皮切 skinSwitch 与资源加载链，再跑千幻 PRECONTENT。
	// 必须的皮切方法（dynamic/postMsgApi/chukuangWorkerApi/qhly_open_small 等）全部在
	// piqiePrecontent 里 Object.assign 装配；不执行它，skinSwitch 就是空壳，点武将无法换肤。
	const mergedPrecontent = function (config) {
		try {
			piqiePrecontent(lib, game, ui, get, ai, _status, window.skinSwitch);
		} catch (e) {
			console.error('[千幻聆音v2] 皮肤切换 precontent 初始化失败：', e);
		}
		return PRECONTENT.call(this, config);
	};

	// [v2融合] 默认恒走皮肤切换：无条件做皮切 dynamicInit/l2dInit，再跑千幻 CONTENT
	const mergedContent = function (config, pack) {
		try {
			piqieContent(lib, game, ui, get, ai, _status, window.skinSwitch);
		} catch (e) {
			console.error('[千幻聆音v2] 皮肤切换 content 初始化失败：', e);
		}
		return CONTENT.call(this, config, pack);
	};

	let mainPackage = {
		name: "千幻聆音",
		content: mergedContent,
		precontent: mergedPrecontent,
		config: mergedConfig,
		help: {},
		package: {
			character: {
				character: {},
				translate: {},
			},
			card: {
				card: {},
				translate: {},
				list: [],
			},
			skill: {
				skill: {},
				translate: {},
			},
			intro:
				"版本号：" +
				extensionInfo.version +
				"<br>内置皮肤切换，兼容多版本 Spine；对局内实时换肤换音。",
			author: "搬山",
			diskURL: "",
			forumURL: "",
			version: extensionInfo.version,
		},
		files: { character: [], card: [], skill: [] },
	};
	// @ts-ignore
	window.qhly_extension_package = mainPackage;
	return mainPackage;
};

export let type = "extension";

export default mainPackageFunc;
