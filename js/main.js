// --- Mock Data ---
const mockData = {
    'inventory-query': [
        { id: 1, warehouse: '深圳仓库', pos: 'A001', salesman: '张三', isCustoms: '是', code: 'A001', fullName: '测试客户A', brief: '测试客户A', packageNum: '测试项目AAA', name: '测试商品AAAA', enName: 'TEST PD AA', dim: '10*10*10', qty: 100, unitWeight: 1.0, totalWeight: 20000.00, totalVolume: 180.03, progress: '进行中', days: 5, maxDays: 30, sku: 'SKU001' },
        { id: 2, warehouse: '广州仓库', pos: '', salesman: '', isCustoms: '是', code: '', fullName: '', brief: '', packageNum: '', name: '测试商品AAAA', enName: 'TEST PD AA', dim: '', qty: '', unitWeight: '', totalWeight: '', totalVolume: '', progress: '', days: '', maxDays: '', sku: '' },
        { id: 3, warehouse: '佛山仓库', pos: '', salesman: '李四', isCustoms: '是', code: 'A003', fullName: '测试客户B', brief: '测试客户B', packageNum: '', name: '测试商品AAAA', enName: 'TEST PD AA', dim: '', qty: '', unitWeight: '', totalWeight: '', totalVolume: '', progress: '', days: '', maxDays: '', sku: '' }
    ],
    'in-out-records': [
        { id: 1, warehouse: '深圳仓库', operator: '张三', opTime: '', changeTime: '2023-10-25 10:00:00', jobNo: 'DH27893279302', jobType: '收货入仓', isCustoms: '否', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 2, warehouse: '深圳仓库', operator: '张三', opTime: '', changeTime: '', jobNo: '', jobType: '订单入仓', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 3, warehouse: '深圳仓库', operator: '李四', opTime: '', changeTime: '', jobNo: '', jobType: '订单外配', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 4, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '异常退仓', isCustoms: '否', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 5, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '打包', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 6, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '打包', isCustoms: '否', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 7, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '订单退库', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 8, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '配货装柜', isCustoms: '否', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 9, warehouse: '义乌仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '转运出库', isCustoms: '是', sku: '测试商品', cnName: 'TEST PD', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 10, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '中转入库', isCustoms: '是', sku: '测试商品', cnName: 'TEST PD', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 11, warehouse: '加纳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '拆柜入库', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 12, warehouse: '加纳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '洗车出库', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 13, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '仓库退库', isCustoms: '否', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 14, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '整车出库', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 15, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '整车入库', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 16, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '拆包', isCustoms: '否', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' },
        { id: 17, warehouse: '深圳仓库', operator: '', opTime: '', changeTime: '', jobNo: '', jobType: '拆包', isCustoms: '是', sku: '', cnName: '', enName: '', mark: '', pieces: '', weight: '', volume: '', brand: '', fba: '', po: '', express: '', inboundNo: '', packType: '', loc: '' }
    ],
    'packing-tasks': [
        {
            id: 1, mark: 'HelenHeba o111', productName: '', items: [{ type: '全包', qty: 2, weight: 43, volume: 33, length: 44, width: 44, height: 0, density: 1.303, amount: 0 }], details: [
                { id: 1, inNo: '20251215135', warehouse: '佛山仓库', type: '货物类别', customer: '运物云/操作部', subNo: '20251215135-1', qty: 2, weight: 43.000, name: '衣服', length: 44.0, width: 44.0, height: '', boxVolume: '', totalVolume: 33.000, date: '2025-12-15 17:32', note: '', maxDays: 10 },
                { id: 2, inNo: '20251215136', warehouse: '佛山仓库', type: '货物类别', customer: '客户A', subNo: '20251215136-1', qty: 5, weight: 12.000, name: '鞋子', length: 30.0, width: 20.0, height: '10', boxVolume: '0.006', totalVolume: 12.000, date: '2025-12-15 18:00', note: '', maxDays: 15 },
                { id: 3, inNo: '20251215137', warehouse: '深圳仓库', type: '货物类别', customer: '客户B', subNo: '20251215137-1', qty: 3, weight: 8.000, name: '包包', length: 25.0, width: 15.0, height: '12', boxVolume: '0.004', totalVolume: 8.000, date: '2025-12-15 18:30', note: '', maxDays: 20 }
            ]
        }
    ]
};

// --- Selectors ---
const pageContent = document.getElementById('page-content');
const navItems = document.querySelectorAll('.sidebar-nav li[data-page]');
const secondarySidebar = document.querySelector('.secondary-sidebar');

// --- Initialization ---
init();

function init() {
    // Default to warehouse page
    const activeNav = document.querySelector('.sidebar-nav li.active');
    if (activeNav && activeNav.getAttribute('data-page') === 'warehouse') {
        secondarySidebar.classList.remove('hidden');
        renderPage('inventory-query');
    } else {
        secondarySidebar.classList.add('hidden');
        // Render something else if needed
    }
    setupEventListeners();
}

function setupEventListeners() {
    // Navigation Click
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const page = item.getAttribute('data-page');

            if (page === 'warehouse') {
                if (item.classList.contains('active')) {
                    secondarySidebar.classList.toggle('hidden');
                } else {
                    navItems.forEach(nav => nav.classList.remove('active'));
                    item.classList.add('active');
                    secondarySidebar.classList.remove('hidden');
                    renderPage('inventory-query');
                }
            } else {
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                secondarySidebar.classList.add('hidden');
                renderPage(page);
            }
        });
    });

    // Secondary Sidebar Collapse/Expand
    const menuTitles = document.querySelectorAll('.menu-group-title');
    menuTitles.forEach(title => {
        title.addEventListener('click', () => {
            const group = title.parentElement;
            group.classList.toggle('collapsed');
        });
    });

    // Secondary Sidebar Menu Items Click
    const secondaryMenuItems = document.querySelectorAll('.secondary-sidebar li[data-page]');
    secondaryMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.getAttribute('data-page');
            secondaryMenuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
            renderPage(page);
        });
    });
}



function renderInventoryQuery() {
    return `
            <div class="inventory-container">
                <div class="filter-panel">
                    <div class="filter-row">
                        <div class="filter-item">
                            <label>仓库</label>
                            <select class="form-select">
                                <option>请选择仓库</option>
                                <option>深圳仓库</option>
                                <option>广州仓库</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <label>客户</label>
                            <input type="text" class="form-input" placeholder="请输入客户">
                        </div>
                        <div class="filter-item">
                            <label>业务员</label>
                            <select class="form-select">
                                <option>请选择业务员</option>
                                <option>张三</option>
                                <option>李四</option>
                            </select>
                        </div>
                        <div class="filter-item">
                            <label>中文/英文品名</label>
                            <input type="text" class="form-input" placeholder="请输入品名">
                        </div>
                        <button class="btn-primary-rect">查询</button>
                    </div>
                    <div class="filter-row" style="margin-top: 10px;">
                        <div class="filter-item">
                            <label>包裹编号</label>
                            <input type="text" class="form-input" placeholder="">
                        </div>
                        <div class="filter-item radio-group">
                            <label>报单状态</label>
                            <div class="radio-options">
                                <label><input type="radio" name="status" checked> <i></i> 全部</label>
                                <label><input type="radio" name="status"> <i></i> 未报单</label>
                                <label><input type="radio" name="status"> <i></i> 已报单</label>
                            </div>
                        </div>
                        <div class="filter-item radio-group">
                            <label>报关确认</label>
                            <div class="radio-options">
                                <label><input type="radio" name="confirm" checked> <i></i> 全部</label>
                                <label><input type="radio" name="confirm"> <i></i> 成品</label>
                                <label><input type="radio" name="confirm"> <i></i> 提货</label>
                            </div>
                        </div>
                        <div class="filter-item radio-group">
                            <label>裸货</label>
                            <div class="radio-options">
                                <label><input type="radio" name="bare" checked> <i></i> ?</label>
                            </div>
                            <i class="far fa-question-circle tip-icon" style="margin-left: 8px;"></i>
                        </div>
                        <div class="filter-actions-right">
                            <i class="fas fa-sign-out-alt action-icon"></i>
                            <i class="fas fa-cog action-icon"></i>
                        </div>
                    </div>
                </div>

                <div class="table-wrapper">
                    <table class="wms-table">
                        <thead>
                            <tr>
                                <th style="width: 30px;"><input type="checkbox"></th>
                                <th style="width: 40px;">#</th>
                                <th>仓库</th>
                                <th>库位</th>
                                <th>业务员</th>
                                <th>是否报关</th>
                                <th>客户代码</th>
                                <th>客户名称</th>
                                <th>客户简称</th>
                                <th>包裹编号</th>
                                <th>品名</th>
                                <th>英文品名</th>
                                <th>单件长*宽*高</th>
                                <th>件数</th>
                                <th>单件重量</th>
                                <th>总重量</th>
                                <th>总体积</th>
                                <th>包裹进度</th>
                                <th>库存天数</th>
                                <th>最大在库天数</th>
                                <th>SKU NO.</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${mockData['inventory-query'].map((row, index) => `
                                <tr>
                                    <td><input type="checkbox"></td>
                                    <td>${index + 1}</td>
                                    <td>${row.warehouse}</td>
                                    <td>${row.pos}</td>
                                    <td>${row.salesman}</td>
                                    <td>${row.isCustoms}</td>
                                    <td>${row.code}</td>
                                    <td>${row.fullName}</td>
                                    <td>${row.brief}</td>
                                    <td>${row.packageNum}</td>
                                    <td>${row.name}</td>
                                    <td>${row.enName}</td>
                                    <td>${row.dim}</td>
                                    <td>${row.qty}</td>
                                    <td>${row.unitWeight}</td>
                                    <td>${row.totalWeight}</td>
                                    <td>${row.totalVolume}</td>
                                    <td>${row.progress}</td>
                                    <td>${row.days}</td>
                                    <td>${row.maxDays}</td>
                                    <td>${row.sku}</td>
                                </tr>
                            `).join('')}
                            ${Array(5).fill(0).map(() => `
                                <tr class="empty-row">
                                    <td><input type="checkbox"></td>
                                    <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
                                </tr>
                            `).join('')}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colspan="13" class="total-label">合计</td>
                                <td>100</td>
                                <td></td>
                                <td>20000.00</td>
                                <td>180.03</td>
                                <td colspan="4"></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div class="action-buttons">
                    <button class="btn-blue-action">报单</button>
                    <button class="btn-outline-action">加入运单</button>
                    <button class="btn-outline-action">客户退库</button>
                    <button class="btn-outline-action">发送消息</button>
                </div>
            </div>
        `;
}

function renderInOutRecords() {
    return `
        <div class="inventory-container">
            <div class="filter-panel">
                <div class="filter-row">
                    <div class="filter-item">
                        <label>仓库</label>
                        <select class="form-select" style="width: 120px;">
                            <option>全库</option>
                            <option>深圳仓库</option>
                            <option>广州仓库</option>
                        </select>
                    </div>
                    <div class="filter-item">
                        <label>库存变动时间</label>
                        <input type="date" class="form-input" style="width: 120px;" placeholder="开始日期">
                        <span>-</span>
                        <input type="date" class="form-input" style="width: 120px;" placeholder="结束日期">
                        <i class="far fa-calendar-alt" style="color: #999;"></i>
                    </div>
                    <div class="filter-item">
                        <label>客户</label>
                        <select class="form-select" style="width: 160px;">
                            <option></option>
                        </select>
                    </div>
                    <div class="filter-item">
                        <label>业务员</label>
                        <select class="form-select" style="width: 120px;">
                            <option></option>
                        </select>
                    </div>
                    <div class="filter-item">
                        <label>中文/英文品名</label>
                        <input type="text" class="form-input" style="width: 200px;">
                    </div>
                    <div class="filter-item">
                        <label>包裹唛头</label>
                        <input type="text" class="form-input" style="width: 150px;">
                    </div>
                    <button class="btn-primary-rect" style="background-color: #1890ff; padding: 5px 15px;">查询</button>
                </div>
                <div class="filter-row" style="margin-top: 10px;">
                    <div class="filter-item">
                        <label>SKU NO</label>
                        <input type="text" class="form-input" style="width: 120px;">
                    </div>
                    <div class="filter-item">
                        <label>FBA号</label>
                        <input type="text" class="form-input" style="width: 150px;">
                    </div>
                    <div class="filter-item">
                        <label>PO号</label>
                        <input type="text" class="form-input" style="width: 150px;">
                    </div>
                    <div class="filter-item">
                        <label>快递子单号</label>
                        <input type="text" class="form-input" style="width: 180px;">
                    </div>
                    <div class="filter-item">
                        <label>仓库作业单号</label>
                        <input type="text" class="form-input" style="width: 180px;">
                    </div>
                    <div class="filter-item">
                        <label>仓库作业类型</label>
                        <select class="form-select" style="width: 150px;">
                            <option></option>
                        </select>
                    </div>
                </div>
            </div>

            <div class="table-wrapper">
                <table class="wms-table">
                    <thead>
                        <tr>
                            <th style="width: 40px;">#</th>
                            <th style="width: 40px;">+/-</th>
                            <th>仓库</th>
                            <th>操作人</th>
                            <th>操作时间</th>
                            <th>库存变动时间</th>
                            <th>仓库作业类型</th>
                            <th>仓库作业单号</th>
                            <th>是否报关</th>
                            <th>SKU NO</th>
                            <th>中文品名</th>
                            <th>英文品名</th>
                            <th>包裹唛头</th>
                            <th>件数</th>
                            <th>单件重量</th>
                            <th>单件体积</th>
                            <th>品牌</th>
                            <th>FBA号</th>
                            <th>PO号</th>
                            <th>快递子单号</th>
                            <th>入库子编号</th>
                            <th>打包方式</th>
                            <th>库位</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${mockData['in-out-records'].map((row, index) => {
        const symbol = ['收货入仓', '订单入仓', '订单外配', '中转入库', '拆柜入库', '整车入库', '拆包'].some(t => row.jobType.includes(t)) ? '+' : '-';
        return `
                            <tr>
                                <td>${index + 1}</td>
                                <td>${symbol}</td>
                                <td>${row.warehouse}</td>
                                <td>${row.operator}</td>
                                <td>${row.opTime}</td>
                                <td style="color: ${row.changeTime ? '#000' : ''}">${row.changeTime}</td>
                                <td>${row.jobType}</td>
                                <td>${row.jobNo}</td>
                                <td>${row.isCustoms}</td>
                                <td>${row.sku}</td>
                                <td>${row.cnName}</td>
                                <td>${row.enName}</td>
                                <td>${row.mark}</td>
                                <td>${row.pieces}</td>
                                <td>${row.weight}</td>
                                <td>${row.volume}</td>
                                <td>${row.brand}</td>
                                <td>${row.fba}</td>
                                <td>${row.po}</td>
                                <td>${row.express}</td>
                                <td>${row.inboundNo}</td>
                                <td>${row.packType}</td>
                                <td>${row.loc}</td>
                            </tr>
                        `;
    }).join('')}
                    </tbody>
                </table>
            </div>

            <div style="margin-top: 10px; font-size: 12px; line-height: 1.8; color: #333;">
                <div>导致当前库存增加的事件：收货入仓、订单入仓、异常退仓、中转入库、拆柜入库、清洗包裹</div>
                <div>导致当前库存减少的事件：订单外配、配货装柜、转运出库、订单退库、仓库退库、整车出库、整车去库、打包去库、打包成包裹</div>
                <div>导致包裹库存增加的事件：收货入仓（按包裹入库）、货物变成打包、异常退仓（按包裹）、中转入库、拆包入库</div>
                <div>导致包裹库存减少的事件：订单外配、配货装柜、转运出库、订单退库、仓库退库、整车出库、整车去库、拆包</div>
            </div>
        </div>
    `;
}

function bindInventoryEvents() {
    // Bind events if needed
}

function renderPage(pageId) {
    let html = '';
    if (pageId === 'inventory-query' || pageId === 'warehouse') {
        html = renderInventoryQuery();
    } else if (pageId === 'in-out-records') {
        html = renderInOutRecords();
    } else if (pageId === 'packing-task') {
        html = renderPackingTask();
    } else {
        html = `<div style="padding: 20px; text-align: center; color: #999;">
                        <i class="fas fa-tools" style="font-size: 48px; margin-bottom: 20px;"></i>
                        <h2>${pageId} 页面正在建设 in progress...</h2>
                    </div>`;
    }
    pageContent.innerHTML = html;

    if (pageId === 'packing-task') {
        bindPackingEvents();
    } else {
        bindInventoryEvents();
        bindPageEvents(pageId);
    }
}

function renderPackingTask() {
    const data = mockData['packing-tasks'][0];
    return `
        <div class="packing-operation-container">
            <!-- Top Specific Tabs (Page tabs simulation) -->
            <div class="operation-header-tabs">
                <div class="op-tab">首页</div>
                <div class="op-tab">出仓管理 <i class="fas fa-times"></i></div>
                <div class="op-tab">入仓登记 <i class="fas fa-times"></i></div>
                <div class="op-tab">打包作业 <i class="fas fa-times"></i></div>
                <div class="op-tab">【66333300000063333】- 打包 <i class="fas fa-times"></i></div>
                <div class="op-tab">【ieghaiewh77883】- 打包 <i class="fas fa-times"></i></div>
                <div class="op-tab active">【${data.mark}】- 打包 <i class="fas fa-times"></i></div>
            </div>

            <!-- Header Inputs -->
            <div class="packing-header">
                <div class="form-group">
                    <label class="required">包裹唛头</label>
                    <input type="text" class="form-control" value="${data.mark}">
                </div>
                <div class="form-group">
                    <label>包裹品名</label>
                    <input type="text" class="form-control" value="${data.productName}" placeholder="请输入">
                </div>
                <div class="btn-group">
                    <button class="btn-upload">上传附件 <i class="fas fa-chevron-down"></i></button>
                    <button class="btn-preview">预览附件</button>
                </div>
            </div>

            <!-- Packing Table -->
            <div class="packing-table-section">
                <div class="table-scroll-wrapper">
                    <table class="packing-edit-table">
                        <thead>
                            <tr>
                                <th style="width: 80px;"></th>
                                <th style="min-width: 150px;">品名</th>
                                <th style="width: 80px;">箱序</th>
                                <th style="width: 80px;">箱数</th>
                                <th style="width: 80px;">内装数</th>
                                <th style="min-width: 120px;"><span class="required">包装方式</span></th>
                                <th>包裹数量</th>
                                <th><span class="required">包裹重量(KG)</span></th>
                                <th><span class="required">包裹体积(CBM)</span></th>
                                <th>包裹长(CM)</th>
                                <th>包裹宽(CM)</th>
                                <th>包裹高(CM)</th>
                                <th>包裹密度</th>
                                <th style="width: 80px;">图片</th>
                                <th>费用金额</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${data.items.map((item, idx) => {
        const productOptions = [...new Set(data.details.map(d => d.name))];
        return `
                                <tr>
                                    <td class="row-actions">
                                        <i class="fas fa-plus-circle add-row"></i>
                                        <i class="fas fa-trash-alt delete-row"></i>
                                    </td>
                                    <td>
                                    <td>
                                        <div class="custom-dropdown" tabindex="0">
                                            <div class="selected-display">请选择 <i class="fas fa-chevron-down"></i></div>
                                            <div class="dropdown-options">
                                                ${productOptions.map(opt => `
                                                    <label class="dropdown-option">
                                                        <input type="checkbox" value="${opt}"> ${opt}
                                                    </label>
                                                `).join('')}
                                            </div>
                                        </div>
                                    </td>
                                    <td><input type="text" class="form-control" value="${idx + 1}"></td>
                                    <td><input type="number" class="form-control" value="1"></td>
                                    <td><input type="number" class="form-control" value=""></td>
                                    <td>
                                        <select class="form-control">
                                            <option ${item.type === '全包' ? 'selected' : ''}>全包</option>
                                        </select>
                                    </td>
                                    <td><input type="number" class="form-control" value="${item.qty}"></td>
                                    <td><input type="number" class="form-control" value="${item.weight}"></td>
                                    <td><input type="number" class="form-control" value="${item.volume}"></td>
                                    <td><input type="number" class="form-control" value="${item.length}"></td>
                                    <td><input type="number" class="form-control" value="${item.width}"></td>
                                    <td><input type="number" class="form-control" value="${item.height}"></td>
                                    <td><input type="number" class="form-control" value="${item.density}"></td>
                                    <td class="img-cell"><i class="fas fa-plus"></i></td>
                                    <td><input type="number" class="form-control" value="${item.amount}"></td>
                                </tr>
                                `;
    }).join('')}
                        </tbody>
                        <tfoot>
                        <tr>
                            <td colspan="6" class="total-label">合计</td>
                            <td>${data.items.reduce((sum, item) => sum + item.qty, 0)}</td>
                            <td>${data.items.reduce((sum, item) => sum + item.weight, 0).toFixed(3)}</td>
                            <td>${data.items.reduce((sum, item) => sum + item.volume, 0).toFixed(3)}</td>
                            <td colspan="3"></td>
                            <td>${(data.items.reduce((sum, item) => sum + item.weight, 0) / data.items.reduce((sum, item) => sum + item.volume, 0) || 0).toFixed(3)}</td>
                            <td></td>
                            <td></td>
                        </tr>
                    </tfoot>
                    </table>
                </div>
            </div>

            <!-- Sub Table Section -->
            <div class="sub-table-header">
                <button class="btn-primary">修改打包数据</button>
            </div>
            
            <div class="sub-tabs">
                <div class="sub-tab active">修改后</div>
                <div class="sub-tab">修改前</div>
                <div class="sub-tab">前后对比分析</div>
            </div>

            <div class="inventory-details-table">
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>入仓单号</th>
                            <th>所在仓库</th>
                            <th>货物类别</th>
                            <th>客户简称</th>
                            <th>入仓子编号</th>
                            <th>入仓件数</th>
                            <th>入仓总重量(KG)</th>
                            <th>品名(中文)</th>
                            <th>长(CM)</th>
                            <th>宽(CM)</th>
                            <th>高(CM)</th>
                            <th>单箱体积(CBM)</th>
                            <th>入仓总体积(CBM)</th>
                            <th>入仓日期</th>
                            <th>入仓备注</th>
                            <th>最大在库天数</th>
                            <th>图片</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.details.map((row, idx) => `
                        <tr>
                            <td>${idx + 1}</td>
                            <td class="blue-text">${row.inNo}</td>
                            <td>${row.warehouse}</td>
                            <td>${row.type}</td>
                            <td>${row.customer}</td>
                            <td>${row.subNo}</td>
                            <td>${row.qty}</td>
                            <td>${row.weight.toFixed(3)}</td>
                            <td><input type="text" class="form-control" value="${row.name}"></td>
                            <td>${row.length.toFixed(1)}</td>
                            <td>${row.width.toFixed(1)}</td>
                            <td>${row.height}</td>
                            <td>${row.boxVolume}</td>
                            <td>${row.totalVolume.toFixed(3)}</td>
                            <td>${row.date}</td>
                            <td>${row.note}</td>
                            <td>${row.maxDays}</td>
                            <td></td>
                        </tr>
                        `).join('')}
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colspan="6">拣货</td>
                            <td>${data.details.reduce((sum, row) => sum + row.qty, 0)}</td>
                            <td>${data.details.reduce((sum, row) => sum + row.weight, 0).toFixed(3)}</td>
                            <td colspan="5"></td>
                            <td>${data.details.reduce((sum, row) => sum + row.totalVolume, 0).toFixed(3)}</td>
                            <td colspan="4"></td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <!-- Footer links -->
            <div class="packing-footer">
                <div class="left-links">
                    <span>打包要求</span>
                    <a href="#" class="blue-link">常用打包要求</a>
                </div>
                <div class="right-links">
                    <span>包装耗材</span>
                    <a href="#" class="blue-link"><i class="fas fa-cog"></i> 设置</a>
                </div>
            </div>
        </div>
    `;
}


function bindPackingEvents() {
    // Custom Dropdown Logic (Delegation) - Prevent duplicates
    if (!pageContent.hasAttribute('data-events-bound')) {
        pageContent.setAttribute('data-events-bound', 'true');

        pageContent.addEventListener('click', (e) => {
            // Toggle Dropdown
            const dropdown = e.target.closest('.custom-dropdown');
            if (dropdown) {
                // If clicking the display or the dropdown container itself (but not options)
                if (e.target.closest('.selected-display') || e.target === dropdown) {
                    // Close other dropdowns
                    document.querySelectorAll('.custom-dropdown.active').forEach(d => {
                        if (d !== dropdown) d.classList.remove('active');
                    });
                    dropdown.classList.toggle('active');
                    e.stopPropagation();
                }
            } else {
                // Click outside closes all
                document.querySelectorAll('.custom-dropdown.active').forEach(d => d.classList.remove('active'));
            }

            // Handle Checkbox Change
            if (e.target.matches('.dropdown-option input[type="checkbox"]')) {
                const container = e.target.closest('.custom-dropdown');
                const selected = Array.from(container.querySelectorAll('input:checked')).map(cb => cb.value);
                const display = container.querySelector('.selected-display');
                display.innerHTML = (selected.length > 0 ? selected.join(', ') : '请选择') + ' <i class="fas fa-chevron-down"></i>';
                // e.stopPropagation(); 
            }
        });
    }

    // Add row in packing table
    const addRowBtns = pageContent.querySelectorAll('.add-row');
    addRowBtns.forEach(btn => {
        btn.onclick = () => { // Use onclick to avoid duplicate listeners if re-bound
            const tbody = pageContent.querySelector('.packing-edit-table tbody');
            const data = mockData['packing-tasks'][0];
            const productOptions = [...new Set(data.details.map(d => d.name))];
            const rowCount = tbody.querySelectorAll('tr').length;

            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td class="row-actions">
                    <i class="fas fa-plus-circle add-row"></i>
                    <i class="fas fa-trash-alt delete-row"></i>
                </td>
                <td>
                    <div class="custom-dropdown" tabindex="0">
                        <div class="selected-display">请选择 <i class="fas fa-chevron-down"></i></div>
                        <div class="dropdown-options">
                            ${productOptions.map(opt => `
                                <label class="dropdown-option">
                                    <input type="checkbox" value="${opt}"> ${opt}
                                </label>
                            `).join('')}
                        </div>
                    </div>
                </td>
                <td><input type="text" class="form-control" value="${rowCount + 1}"></td>
                <td><input type="number" class="form-control" value="1"></td>
                <td><input type="number" class="form-control" value=""></td>
                <td>
                    <select class="form-control">
                        <option>全包</option>
                    </select>
                </td>
                <td><input type="number" class="form-control" value="0"></td>
                <td><input type="number" class="form-control" value="0"></td>
                <td><input type="number" class="form-control" value="0"></td>
                <td><input type="number" class="form-control" value="0"></td>
                <td><input type="number" class="form-control" value="0"></td>
                <td><input type="number" class="form-control" value="0"></td>
                <td><input type="number" class="form-control" value="0"></td>
                <td class="img-cell"><i class="fas fa-plus"></i></td>
                <td><input type="number" class="form-control" value="0"></td>
            `;
            tbody.appendChild(newRow);
            bindPackingEvents(); // Re-bind for new elements
        };
    });

    // Delete row
    const deleteRowBtns = pageContent.querySelectorAll('.delete-row');
    deleteRowBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            if (pageContent.querySelectorAll('.packing-edit-table tbody tr').length > 1) {
                row.remove();
            } else {
                alert('至少保留一行打包记录');
            }
        });
    });

    // Sub-tab switching
    const subTabs = pageContent.querySelectorAll('.sub-tab');
    subTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            subTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
}


function renderReportList() {
    return `
            <div class="breadcrumb">
                <span>首页</span><span>仓库</span><span>库存</span>
            </div>
            <div class="card">
                <div class="tabs">
                    <div class="tab-item active">未报单</div>
                    <div class="tab-item">已报单</div>
                </div>
                <div class="filter-form">
                    <div class="form-group"><label>仓库</label><select class="form-control"><option>请选择仓库</option></select></div>
                    <div class="form-group"><label>客户</label><input type="text" class="form-control" placeholder=""></div>
                    <div class="form-group"><label>业务员</label><select class="form-control"><option>请选择业务员</option></select></div>
                    <div class="form-group"><label>中文/英文品名</label><input type="text" class="form-control" placeholder=""></div>
                    <div class="form-group" style="width:100%">
                         <label>报单状态</label>
                         <label style="width:auto;margin-right:10px"><input type="radio" name="status" checked> 全部</label>
                         <label style="width:auto;margin-right:10px"><input type="radio" name="status"> 未报单</label>
                         <label style="width:auto;margin-right:10px"><input type="radio" name="status"> 已报单</label>
                         <label style="margin-left:20px">报关种类</label>
                         <label style="width:auto;margin-right:10px"><input type="radio" name="type" checked> 全部</label>
                         <label style="width:auto;margin-right:10px"><input type="radio" name="type"> 报关</label>
                         <label style="width:auto;margin-right:10px"><input type="radio" name="type"> 报贸</label>
                         <i class="far fa-question-circle" style="color:#ccc"></i>
                         <button class="btn btn-primary" style="margin-left:auto"><i class="fas fa-search"></i> 查询</button>
                    </div>
                </div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th><input type="checkbox"></th>
                                <th>#</th>
                                <th>仓库</th>
                                <th>业务员</th>
                                <th>客户代码</th>
                                <th>客户名称</th>
                                <th>客户简称</th>
                                <th>柜号/唛头</th>
                                <th>品名</th>
                                <th>英文品名</th>
                                <th>单据重(KG)</th>
                                <th>总体积</th>
                                <th>总件数</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${mockData['report-list'].map((row, index) => `
                                <tr>
                                    <td><input type="checkbox"></td>
                                    <td>${index + 1}</td>
                                    <td>${row.warehouse}</td>
                                    <td>${row.salesman}</td>
                                    <td>${row.code}</td>
                                    <td>${row.name}</td>
                                    <td>${row.brief}</td>
                                    <td>${row.product}</td>
                                    <td>${row.pName}</td>
                                    <td>${row.enName}</td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            `).join('')}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colspan="10" style="text-align:right;font-weight:bold">总计</td>
                                <td style="font-weight:bold">100</td>
                                <td style="font-weight:bold">20000.00</td>
                                <td style="font-weight:bold">150.05</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
                <div class="footer-actions">
                    <button class="btn btn-primary">报单</button>
                    <button class="btn">加入清单</button>
                </div>
            </div>
        `;
}

function bindPageEvents(pageId) {
    // Bind tab switching within pages
    const tabs = pageContent.querySelectorAll('.tab-item');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // Could re-filter data here if needed for more realism
        });
    });
}

