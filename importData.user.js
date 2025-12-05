
// ==UserScript==
// @name         数据展示脚本
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  在网页中动态展示项目数据
// @author       您的名字
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // 提取的数据
    const data = [
        { name: "KLKTNofficial", tag: "Flow上艺术家NFT平台/6.4M/Animoca Brands/Dapper Labs/软银前 CSO 兼董事会成员 Katsunori Sago" },
        { name: "Thetanuts Finance", tag: "Option Vaults/Arbitrum One/2303/35M/Polychain" },
        { name: "EthSign", tag: "WEB3电子签名/2203/12M/红杉印度/Mirana Ventures" },
        { name: "cega", tag: "SOL奇异期权产品/2303/9M/Coinbase Solana Dragonfly" },
        { name: "Ascenders", tag: "AVAX 3A RPG链游/2203/6.4M/Paramount Capital/3AC/Sino Global Capital/DeFiance Capital/GuildFi" }
        // 继续添加更多数据...
    ];

    // 创建按钮用于显示数据
    const button = document.createElement('button');
    button.textContent = '显示项目数据';
    button.style.position = 'fixed';
    button.style.top = '10px';
    button.style.right = '10px';
    button.style.zIndex = 1000;
    button.style.padding = '10px';
    button.style.backgroundColor = '#007BFF';
    button.style.color = '#FFF';
    button.style.border = 'none';
    button.style.cursor = 'pointer';

    // 点击按钮显示数据
    button.addEventListener('click', () => {
        const container = document.createElement('div');
        container.style.position = 'fixed';
        container.style.top = '50px';
        container.style.right = '10px';
        container.style.width = '300px';
        container.style.height = '400px';
        container.style.overflowY = 'auto';
        container.style.backgroundColor = '#FFF';
        container.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        container.style.padding = '10px';
        container.style.zIndex = 1000;

        // 添加内容到容器
        data.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.style.marginBottom = '10px';
            itemDiv.innerHTML = `
                <strong>${item.name}</strong><br>
                标签: ${item.tag}
            `;
            container.appendChild(itemDiv);
        });

        // 关闭按钮
        const closeButton = document.createElement('button');
        closeButton.textContent = '关闭';
        closeButton.style.marginTop = '10px';
        closeButton.style.padding = '5px';
        closeButton.style.backgroundColor = '#DC3545';
        closeButton.style.color = '#FFF';
        closeButton.style.border = 'none';
        closeButton.style.cursor = 'pointer';
        closeButton.addEventListener('click', () => {
            document.body.removeChild(container);
        });

        container.appendChild(closeButton);
        document.body.appendChild(container);
    });

    // 将按钮添加到网页
    document.body.appendChild(button);
})();
