import { lib,get,_status,ui,game,ai } from './noname.js';

export let PRECONTENT = function (config) {
    //-----Q-----END-----
    // @ts-ignore
    if(window.decadeUI && !window.decadeUI.dynamicSkin){
      // @ts-ignore
      window.decadeUI.dynamicSkin = {};
    }
        // @ts-ignore
        game.qhly_hasExtension = function (str) {
          if (!str || typeof str != 'string') return false;
          // [v2融合] 千幻聆音=本包、十周年UI=前置依赖、皮肤切换=内置功能，三者恒真。
          // 默认恒走皮肤切换：content.js 中所有皮切接管判断（hasExtension('皮肤切换')）启用，
          // !hasExtension('皮肤切换') 的千幻原生换肤分支让位给皮切。
          if (str === '千幻聆音' || str === '十周年UI' || str === '皮肤切换') return true;
          if (lib.config && lib.config.extensions) {
            for (var i of lib.config.extensions) {
              if (i.indexOf(str) == 0) {
                if (lib.config['extension_' + i + '_enable']) return true;
              }
            }
          }
          return false;
        };
        // @ts-ignore
        if (!lib.qhly_viewskin) {
          // @ts-ignore
          lib.qhly_viewskin = {};
        }
        /*舍弃了其他皮肤窗口*/
        // @ts-ignore
        lib.qhly_viewskin['decade'] = {
          name: '十周年',
          whr: 2.22,
          buttonImage: 'extension/千幻聆音/theme/decade/button.jpg',
          buttonPressedImage: 'extension/千幻聆音/theme/decade/buttonsel.jpg',
          favouriteImage: 'extension/千幻聆音/theme/decade/newui_fav_dc.png',
          forbidImage: 'extension/千幻聆音/theme/decade/newui_forbid_dc.png',
          rankImage: 'extension/千幻聆音/theme/decade/newui_rank_dc.png',
          musicImage: 'extension/千幻聆音/theme/decade/newui_music_dc.png',
          checkBoxImage: 'extension/千幻聆音/image/newui_checkbox_unchecked.png',
          checkBoxCheckedImage: 'extension/千幻聆音/theme/wz/newui_checkbox_checked_wz.png',
          skillPagePlayAudioButtonImage: 'extension/千幻聆音/theme/decade/skillvoice.png',
          skinPagePlayAudioButtonImage: 'extension/千幻聆音/theme/wz/qhly_pic_playaudiobutton_wz.png',
    
          onchange: function () {
            game.saveConfig('qhly_viewskin_css', 'newui_dc');
          },
          // @ts-ignore
          changeViewSkin: function (view) {
    
          },
          // @ts-ignore
          skinPage: function (pageName, view) {
    
          }
        };
    
        // @ts-ignore
        lib.qhly_viewskin['shousha'] = {
          name: '无名杀',
          whr: 2.22,
          buttonImage: 'extension/千幻聆音/theme/shousha/chr_detail_skill_button_normal.jpg',
          buttonPressedImage: 'extension/千幻聆音/theme/shousha/chr_detail_skill_button_selected.jpg',
          favouriteImage: 'extension/千幻聆音/theme/shousha/newui_fav_ss.png',
          forbidImage: 'extension/千幻聆音/theme/shousha/newui_forbid_ss.png',
          rankImage: 'extension/千幻聆音/theme/shousha/newui_rank_ss.png',
          musicImage: 'extension/千幻聆音/theme/shousha/newui_music_ss.png',
          skinImage: 'extension/千幻聆音/theme/shousha/newui_skin_ss.png',
          checkBoxImage: 'extension/千幻聆音/image/newui_checkbox_unchecked.png',
          checkBoxCheckedImage: 'extension/千幻聆音/theme/wz/newui_checkbox_checked_wz.png',
          skillPagePlayAudioButtonImage: 'extension/千幻聆音/theme/decade/skillvoice.png',
          skinPagePlayAudioButtonImage: 'extension/千幻聆音/theme/wz/qhly_pic_playaudiobutton_wz.png',
          hasJs:true,
          onchange: function () {
          },
          // @ts-ignore
          changeViewSkin: function (view) {
    
          },
          // @ts-ignore
          skinPage: function (pageName, view) {
    
          }
        };
      
       // @ts-ignore
if (!lib.config.dev) {
          game.saveConfig('dev', true);
          if (_status.connectMode) return;
          lib.cheat.i();
        }
        // @ts-ignore
        if ((lib.config.qhly_currentViewSkin == 'decade' || lib.config.qhly_currentViewSkin == 'shousha') && !lib.config['extension_千幻聆音_qhly_decadeCloseDynamic']) window._qhlyThunder = true;//用于判断是否打开的是千幻聆音雷修版
        // @ts-ignore
        window._qhlyThunderKey = ['init', 'uninit', 'reinit', 'playDynamic', 'stopDynamic', 'showCharacter'];
        // @ts-ignore
        lib.qhly_path = lib.assetURL + 'extension/千幻聆音/';
        // @ts-ignore
        window.qhly_version = 5;
        var cssUrl = lib.assetURL + 'extension/千幻聆音';
        lib.init.css(cssUrl, 'extension');
        if(lib.config.qhly_viewskin_css){
          if(lib.config.qhly_viewskin_css.indexOf('extension/') == 0){
            lib.init.css(lib.assetURL+lib.config.qhly_viewskin_css,'main');
          }else{
            lib.init.css(cssUrl + '/theme', lib.config.qhly_viewskin_css ? lib.config.qhly_viewskin_css : 'newui');
          }
        }else{
          lib.init.css(cssUrl + '/theme','newui');
        }
        // @ts-ignore
        window.qhly_import = function (func) {
          func(lib, game, ui, get, ai, _status);
        };
        // @ts-ignore
        window.qhly_import_safe = function (func) {
          try {
            func(lib, game, ui, get, ai, _status);
          } catch (e) {
            alert("JS文件解析失败");
          }
        };
        // @ts-ignore
        lib.init.js(lib.qhly_path + '/data/sanguoskininfo.js');
        // @ts-ignore
        lib.init.js(lib.qhly_path + 'skinShare.js');
        // @ts-ignore
        lib.init.js(lib.qhly_path + 'skinEdit.js');
        // @ts-ignore
        lib.init.js(lib.qhly_path + '/data/dom-to-image.js');
        // @ts-ignore
        lib.init.js(lib.qhly_path, 'skinChange', function () {
          let str = '千幻聆音：检测到skinChange.js中';
          const keys = ['source', 'audio', 'image'];
          let value = [];
          let alerted = false;
          // @ts-ignore
          Object.keys(lib.qhly_skinChange).forEach(character => {
            // @ts-ignore
            Object.keys(lib.qhly_skinChange[character]).forEach(skin => {
              // @ts-ignore
              Object.keys(lib.qhly_skinChange[character][skin]).forEach(key => {
                if (keys.includes(key)) {
                  value.add(key);
                  // @ts-ignore
                  if (typeof lib.qhly_skinChange[character][skin][key] != 'string') {
                    str += (character + '的皮肤“' + skin + '”中的“' + key + '”属性填写错误，请检查！');
                    alert(str);
                    alerted = true;
                  }
                  if (key != 'source') {
                    // @ts-ignore
                    lib.qhly_skinChange[character][skin][key + '1'] = lib.qhly_skinChange[character][skin][key];
                    // @ts-ignore
                    if (key == 'audio') lib.qhly_skinChange[character][skin][key + '2'] = skin + '/';
                    else {
                      // @ts-ignore
                      lib.qhly_skinChange[character][skin][key + '2'] = character + '/' + skin + '.jpg';
                    }
                  }
                }
              })
              if (value.length < 3 && !alerted) {
                str += (character + '的皮肤“' + skin + '”中的属性填写不全，请检查至少包含source、audio、image这3条属性！');
                alert(str);
              }
              str = '千幻聆音：检测到skinChange.js中';
              value = [];
            })
          })
        });
        // @ts-ignore
        if(lib.qhly_viewskin[lib.config.qhly_currentViewSkin] && lib.qhly_viewskin[lib.config.qhly_currentViewSkin].hasJs){
          // @ts-ignore
          let hasJs = lib.qhly_viewskin[lib.config.qhly_currentViewSkin].hasJs;
          if(typeof hasJs == 'string'){
            // @ts-ignore
            lib.init.js([lib.qhly_path+"model/diy.js",hasJs]);
          }else if(hasJs){
            // @ts-ignore
            var vsJsPath = lib.qhly_path + 'theme/'+lib.config.qhly_currentViewSkin+"/code/"+lib.config.qhly_currentViewSkin+".js";
            lib.init.js(vsJsPath);
          }
        }
        // @ts-ignore
        window.qhly_audio_redirect = {
    
        };
        // @ts-ignore
        if(lib.config.qhly_funcLoadInPrecontent){
          // @ts-ignore
          window.qhly_inPercontent = true;
          // @ts-ignore
          window.qhly_extension_package.content(config,window.qhly_extension_package);
          // @ts-ignore
          window.qhly_inPercontent = false;
        }
};