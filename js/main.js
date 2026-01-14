const pageConfigs = {
    'inbound-management': {
        customer: { label: '客户', visible: true, editable: true, required: false },
        salesman: { label: '业务员', visible: true, editable: true, required: false },
        refNo: { label: '参考号', visible: true, editable: true, required: false },
        warehouse: { label: '仓库', visible: true, editable: true, required: true },
        inboundTime: { label: '入仓时间', visible: true, editable: true, required: false },
        deliveryMethod: { label: '到仓方式', visible: true, editable: true, required: false },
        trackingNo: { label: '快递单号', visible: true, editable: true, required: false },
        remarks: { label: '入仓备注', visible: true, editable: true, required: false },
        courier: { label: '快递公司', visible: true, editable: true, required: false }
    }
};

function renderFieldItem(pageId, fieldId, content, isDesignMode = false) {
    const cfg = pageConfigs[pageId][fieldId];
    if (!cfg) return content;

    let itemClass = 'form-item';
    if (!cfg.visible && !isDesignMode) itemClass += ' field-hidden';
    if (!cfg.editable && !isDesignMode) itemClass += ' field-readonly';

    // Add opacity or dashed border if hidden in design mode
    let designStyles = '';
    if (isDesignMode && !cfg.visible) designStyles = 'style="opacity: 0.5; outline: 1px dashed #ccc;"';

    const label = `${cfg.required ? '<span class="required-star">*</span>' : ''}${cfg.label}`;
    const bgStyle = cfg.bgColor ? `style="background-color: ${cfg.bgColor};"` : '';

    if (isDesignMode) {
        return `
            <div class="field-design-wrapper" data-field-id="${fieldId}" ${designStyles} ${bgStyle}>
                <div class="${itemClass}">
                    <label>${label}</label>
                    <div style="flex:1; pointer-events:none;">${content}</div>
                </div>
            </div>
        `;
    }

    return `
        <div class="${itemClass}" ${bgStyle}>
            <label>${label}</label>
            ${content}
        </div>
    `;
}

// --- Mock Data ---
const mockData = {
    'inventory-query': [
        { id: 1, warehouse: '深圳仓库', jobNo: 'DH20231024001', inTime: '2023-10-24 10:00', pos: 'A001', salesman: '张三', isCustoms: '是', code: 'A001', fullName: '测试客户A', brief: '测试客户A', packageNum: '测试项目AAA', name: '测试商品AAAA', enName: 'TEST PD AA', dim: '10*10*10', qty: 100, unitWeight: 1.0, totalWeight: 20000.00, totalVolume: 180.03, isReported: true, progress: '进行中', days: 5, maxDays: 30, sku: 'SKU001' },
        { id: 2, warehouse: '广州仓库', jobNo: 'DH20231024002', inTime: '2023-10-24 11:30', pos: '', salesman: '', isCustoms: '是', code: '', fullName: '', brief: '', packageNum: '', name: '测试商品AAAA', enName: 'TEST PD AA', dim: '', qty: '', unitWeight: '', totalWeight: '', totalVolume: '', isReported: false, progress: '', days: '', maxDays: '', sku: '' },
        { id: 3, warehouse: '佛山仓库', jobNo: 'DH20231024003', inTime: '2023-10-25 09:20', pos: '', salesman: '李四', isCustoms: '是', code: 'A003', fullName: '测试客户B', brief: '测试客户B', packageNum: '', name: '测试商品AAAA', enName: 'TEST PD AA', dim: '', qty: '', unitWeight: '', totalWeight: '', totalVolume: '', isReported: true, progress: '', days: '', maxDays: '', sku: '' }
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
const secondarySidebar = document.querySelector('.secondary-sidebar');

// --- Tab State ---
let openTabs = [
    { id: 'workbench', title: '首页', closable: false }
];
let activeTabId = 'workbench';

// --- Initialization ---
init();

function init() {
    // Check if URL or something specifies initial page, otherwise open inventory-query as well
    openTab('inventory-query', '库存查询');

    // Default to show warehouse sidebar if that's the active main module
    const activeNav = document.querySelector('.sidebar-nav li.active');
    if (activeNav && activeNav.getAttribute('data-page') === 'warehouse') {
        secondarySidebar.classList.remove('hidden');
    }

    setupEventListeners();
}

function updateTabsUI() {
    const tabsContainer = document.querySelector('.page-tabs');
    if (!tabsContainer) return;

    tabsContainer.innerHTML = openTabs.map(tab => `
        <div class="tab-item ${tab.id === activeTabId ? 'active' : ''}" onclick="switchTab('${tab.id}')">
            ${tab.title}
            ${tab.closable ? `<i class="fas fa-times" onclick="closeTab('${tab.id}', event)"></i>` : ''}
        </div>
    `).join('');
}

function openTab(id, title) {
    const existing = openTabs.find(t => t.id === id);
    if (!existing) {
        openTabs.push({ id, title, closable: true });
    }
    activeTabId = id;
    updateTabsUI();
    renderPage(id);
}

function switchTab(id) {
    activeTabId = id;
    updateTabsUI();
    renderPage(id);
}

function closeTab(id, e) {
    if (e) e.stopPropagation();
    const index = openTabs.findIndex(t => t.id === id);
    if (index === -1) return;

    openTabs.splice(index, 1);

    if (activeTabId === id) {
        activeTabId = openTabs[openTabs.length - 1].id;
    }

    updateTabsUI();
    renderPage(activeTabId);
}

function setupEventListeners() {
    // Main sidebar navigation
    const mainNavItems = document.querySelectorAll('.sidebar-nav li[data-page]');
    mainNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const page = item.getAttribute('data-page');

            // UI state for main nav
            mainNavItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            if (page === 'warehouse') {
                secondarySidebar.classList.remove('hidden');
                // Don't auto-open a tab if clicking warehouse? 
                // In image, warehouse sidebar stays open. 
            } else {
                secondarySidebar.classList.add('hidden');
                const title = item.querySelector('span')?.innerText || page;
                openTab(page, title);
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
        item.addEventListener('click', (e) => {
            const page = item.getAttribute('data-page');
            const title = item.innerText.trim();

            secondaryMenuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');

            openTab(page, title);
        });
    });
}



// --- Filter State ---
let inventoryFilter = { jobNo: '', inTime: '' };

function renderInventoryQuery(activeTab = 'real-time') {
    const isBatch = activeTab === 'batch';
    let data = [...mockData['inventory-query']];

    // Apply filters for Batch Inventory
    if (isBatch) {
        if (inventoryFilter.jobNo) {
            data = data.filter(row => (row.jobNo || '').toLowerCase().includes(inventoryFilter.jobNo.toLowerCase()));
        }
        if (inventoryFilter.inTime) {
            data = data.filter(row => (row.inTime || '').includes(inventoryFilter.inTime));
        }
    }

    return `
        <div class="inventory-container">
            <!-- Top Specific Tabs (Page tabs simulation) -->
            <div class="operation-header-tabs" style="margin-bottom: 0; padding-bottom: 0;">
                <div class="op-tab ${activeTab === 'real-time' ? 'active' : ''}" data-tab="real-time">实时库存</div>
                <div class="op-tab ${activeTab === 'batch' ? 'active' : ''}" data-tab="batch">批次库存</div>
            </div>

            <div class="filter-panel" style="border-top: none;">
                <div class="filter-row">
                    <div class="filter-item">
                        <label>仓库</label>
                        <select class="form-select" style="width: 120px;">
                            <option></option>
                            <option>深圳仓库</option>
                            <option>广州仓库</option>
                        </select>
                    </div>
                    <div class="filter-item">
                        <label>客户</label>
                        <input type="text" class="form-input" placeholder="代码/简称/英文名" style="width: 150px;">
                    </div>
                    <div class="filter-item">
                        <label>业务员</label>
                        <select class="form-select" style="width: 100px;">
                            <option></option>
                        </select>
                    </div>
                    <div class="filter-item">
                        <label>品名</label>
                        <input type="text" class="form-input" style="width: 120px;">
                    </div>
                    <button class="btn-primary-rect" style="background-color: #1890ff; padding: 5px 20px;">查询</button>
                </div>
                <div class="filter-row" style="margin-top: 10px;">
                    <div class="filter-item">
                        <label>英文品名</label>
                        <input type="text" class="form-input" style="width: 120px;">
                    </div>
                    <div class="filter-item">
                        <label>包装唛头</label>
                        <input type="text" class="form-input" style="width: 150px;">
                    </div>
                    <div class="filter-item radio-group">
                        <label>报单状态</label>
                        <div class="radio-options">
                            <label><input type="radio" name="report-status" value="unreported" checked> <i></i> 未报单</label>
                            <label><input type="radio" name="report-status" value="reported"> <i></i> 已报单</label>
                        </div>
                    </div>
                    <div class="filter-item radio-group">
                        <label>状态确认</label>
                        <div class="radio-options">
                            <label><input type="radio" name="state-confirm" value="bare" checked> <i></i> 裸货</label>
                            <label><input type="radio" name="state-confirm" value="finished"> <i></i> 成品</label>
                        </div>
                        <i class="far fa-question-circle tip-icon" style="margin-left: 8px; color: #ccc; cursor: pointer;"></i>
                    </div>
                    
                    <div class="filter-actions-right" style="margin-left: auto; display: flex; gap: 15px; align-items: center;">
                        <i class="fas fa-sign-out-alt action-icon" title="导出" style="color: #999; cursor: pointer;"></i>
                        <i class="fas fa-cog action-icon" title="设置" style="color: #999; cursor: pointer;"></i>
                    </div>
                </div>
            </div>

            <div class="table-wrapper" style="overflow: auto; max-height: 600px; margin-top: 10px; border: 1px solid #eee;">
                <table class="wms-table" style="min-width: ${isBatch ? '2000px' : '1800px'};">
                    <thead>
                        <tr>
                            <th style="width: 40px;"><input type="checkbox"></th>
                            <th style="width: 40px;">#</th>
                            <th style="width: 100px;">仓库</th>
                            ${isBatch ? `
                                <th style="width: 150px; position: relative;">仓库作业单号 <i class="fas fa-filter header-filter-btn" data-filter="jobNo"></i></th>
                                <th style="width: 150px; position: relative;">入仓时间 <i class="fas fa-filter header-filter-btn" data-filter="inTime"></i></th>
                            ` : ''}
                            <th style="width: 100px;">库位</th>
                            <th style="width: 80px;">业务员</th>
                            <th style="width: 80px;">报关</th>
                            <th style="width: 80px;">报单</th>
                            <th style="width: 100px;">客户代码</th>
                            <th style="width: 150px;">客户名称</th>
                            <th style="width: 100px;">客户简称</th>
                            <th style="width: 150px;">包装唛头</th>
                            <th style="width: 120px;">品名</th>
                            <th style="width: 120px;">英文品名</th>
                            <th style="width: 120px;">单件长*宽*高</th>
                            <th style="width: 80px;">件数</th>
                            <th style="width: 80px;">单件重量</th>
                            <th style="width: 100px;">总重量</th>
                            <th style="width: 100px;">总体积</th>
                            <th style="width: 100px;">包装规格</th>
                            <th style="width: 100px;">库存件数</th>
                            <th style="width: 120px;">最大在库天数</th>
                            <th style="width: 100px;">SKU NO.</th>
                            <th style="width: 120px;">条码</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map((row, index) => `
                            <tr>
                                <td><input type="checkbox"></td>
                                <td>${index + 1}</td>
                                <td>${row.warehouse}</td>
                                ${isBatch ? `
                                    <td>${row.jobNo || 'DH20231024001'}</td>
                                    <td>${row.inTime || '2023-10-24 10:00'}</td>
                                ` : ''}
                                <td>${row.pos || ''}</td>
                                <td>${row.salesman || ''}</td>
                                <td>${row.isCustoms || ''}</td>
                                <td>${row.isReported ? '是' : '否'}</td>
                                <td>${row.code || ''}</td>
                                <td>${row.fullName || ''}</td>
                                <td>${row.brief || ''}</td>
                                <td>${row.packageNum || ''}</td>
                                <td>${row.name || ''}</td>
                                <td>${row.enName || ''}</td>
                                <td>${row.dim || ''}</td>
                                <td>${row.qty || ''}</td>
                                <td>${row.unitWeight || ''}</td>
                                <td>${row.totalWeight || ''}</td>
                                <td>${row.totalVolume || ''}</td>
                                <td></td>
                                <td></td>
                                <td>${row.maxDays || ''}</td>
                                <td>${row.sku || ''}</td>
                                <td></td>
                            </tr>
                        `).join('')}
                        ${Array(12).fill(0).map(() => `
                            <tr>
                                <td><input type="checkbox"></td>
                                <td></td><td></td>
                                ${isBatch ? '<td></td><td></td>' : ''}
                                <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
                            </tr>
                        `).join('')}
                    </tbody>
                    <tfoot style="position: sticky; bottom: 0; background: #fff; z-index: 10;">
                        <tr style="font-weight: bold; background-color: #fafafa;">
                            <td colspan="${isBatch ? 16 : 14}" style="text-align: left; padding-left: 10px;">合计</td>
                            <td>100</td>
                            <td></td>
                            <td>20000.00</td>
                            <td>180.03</td>
                            <td colspan="5"></td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <div class="action-buttons" style="margin-top: 15px; display: flex; gap: 10px;">
                <button class="btn-blue-action action-apply-pack" style="padding: 5px 20px;">申请打包</button>
                <button class="btn-blue-action action-report" style="padding: 5px 20px;">报单</button>
                <button class="btn-outline-action action-join-waybill" style="padding: 5px 20px; border-color: #1890ff; color: #1890ff;">加入运单</button>
                <button class="btn-outline-action action-customer-return" style="padding: 5px 20px; border-color: #1890ff; color: #1890ff;">客户退库</button>
                <button class="btn-outline-action action-send-message" style="padding: 5px 20px; border-color: #1890ff; color: #1890ff;">发送消息</button>
            </div>
        </div>
        
        <!-- Header Filter Popups -->
        <div id="header-filter-popup" class="header-filter-popup">
            <!-- Content will be injected by js -->
        </div>

        <!-- Message Notification Modal -->
        <div id="message-notify-modal" class="modal-overlay" style="display: none; z-index: 4000;">
            <div class="modal-content" style="width: 500px; padding: 0; border-radius: 4px;">
                <div class="modal-header" style="padding: 15px 20px; border-bottom: 1px solid #f0f0f0; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-weight: 500; font-size: 16px;">消息通知</span>
                    <i class="fas fa-times close-message-modal" style="cursor: pointer; color: #999;"></i>
                </div>
                <div class="modal-body" style="padding: 20px;">
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 10px; font-weight: 500;">人员范围</label>
                        <div class="radio-group" style="display: flex; flex-direction: column; gap: 10px;">
                            <label style="cursor: pointer;"><input type="radio" name="notify-scope" checked> <i></i> 所选客户的业务员</label>
                            <label style="cursor: pointer;"><input type="radio" name="notify-scope"> <i></i> 其他人员</label>
                        </div>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 10px; font-weight: 500;">通知内容</label>
                        <textarea class="form-input" style="width: 100%; height: 100px; padding: 10px; resize: none;">库存超期了，请向客户确认尽快发货</textarea>
                    </div>
                </div>
                <div class="modal-footer" style="padding: 15px 20px; border-top: 1px solid #f0f0f0; display: flex; justify-content: flex-end; gap: 10px;">
                    <button class="btn-outline-action close-message-modal" style="padding: 4px 20px; border-color: #d9d9d9; color: #666;">取消</button>
                    <button class="btn-blue-action" id="send-message-confirm" style="padding: 4px 20px;">发送</button>
                </div>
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
    const container = document.querySelector('.inventory-container');
    if (!container) return;

    // Tabs logic - Re-render on switch
    const tabs = container.querySelectorAll('.operation-header-tabs .op-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const activeTab = tab.getAttribute('data-tab');
            pageContent.innerHTML = renderInventoryQuery(activeTab);
            bindInventoryEvents();
        });
    });

    // Button visibility logic based on Report Status and Cargo Type
    const reportRadios = container.querySelectorAll('input[name="report-status"]');
    const stateRadios = container.querySelectorAll('input[name="state-confirm"]');

    const updateButtons = () => {
        const reportRadio = container.querySelector('input[name="report-status"]:checked');
        const reportValue = reportRadio?.value;
        const bareRadio = container.querySelector('input[name="state-confirm"][value="bare"]');
        const finishedRadio = container.querySelector('input[name="state-confirm"][value="finished"]');

        // Constraint: If 'Reported', only 'Finished Product' is allowed
        if (reportValue === 'reported') {
            if (bareRadio) {
                bareRadio.disabled = true;
                bareRadio.parentElement.style.opacity = '0.5';
                bareRadio.parentElement.style.cursor = 'not-allowed';
            }
            if (bareRadio && bareRadio.checked) {
                finishedRadio.checked = true;
            }
        } else {
            if (bareRadio) {
                bareRadio.disabled = false;
                bareRadio.parentElement.style.opacity = '1';
                bareRadio.parentElement.style.cursor = 'pointer';
            }
        }

        const stateValue = container.querySelector('input[name="state-confirm"]:checked')?.value;
        const applyPack = container.querySelector('.action-apply-pack');
        const report = container.querySelector('.action-report');
        const joinWaybill = container.querySelector('.action-join-waybill');
        const customerReturn = container.querySelector('.action-customer-return');
        const sendMessage = container.querySelector('.action-send-message');

        // Reset visibility
        [applyPack, report, joinWaybill, customerReturn, sendMessage].forEach(b => b && (b.style.display = 'none'));

        // If 'Reported' (已报单) is selected, hide all buttons (per previous requirement)
        if (reportValue === 'reported') {
            return;
        }

        // Show buttons based on stateValue
        if (stateValue === 'bare') {
            [applyPack, customerReturn, sendMessage].forEach(b => b && (b.style.display = 'inline-block'));
        } else if (stateValue === 'finished') {
            [report, joinWaybill, sendMessage].forEach(b => b && (b.style.display = 'inline-block'));
        }
    };

    [...reportRadios, ...stateRadios].forEach(radio => {
        radio.addEventListener('change', updateButtons);
    });
    updateButtons(); // Initial call

    // Message Notification Modal Logic
    const messageBtn = container.querySelector('.action-send-message');
    const messageModal = document.querySelector('#message-notify-modal');
    if (messageBtn && messageModal) {
        messageBtn.onclick = () => {
            messageModal.style.display = 'flex';
        };
        const closeModals = () => {
            messageModal.style.display = 'none';
        };
        messageModal.querySelectorAll('.close-message-modal').forEach(btn => {
            btn.onclick = closeModals;
        });
        const confirmBtn = messageModal.querySelector('#send-message-confirm');
        confirmBtn.onclick = () => {
            alert('消息已发送');
            closeModals();
        };
    }

    // Header filter logic
    const filterBtns = container.querySelectorAll('.header-filter-btn');
    const filterPopup = document.querySelector('#header-filter-popup');

    if (filterBtns.length > 0 && filterPopup) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const filterType = btn.getAttribute('data-filter');
                const rect = btn.getBoundingClientRect();

                filterPopup.style.top = (rect.bottom + 10) + 'px';
                filterPopup.style.left = rect.left + 'px';

                let content = '';
                if (filterType === 'jobNo') {
                    content = `
                        <div class="filter-popup-content">
                            <label style="font-size: 12px; color: #666; font-weight: 500;">单号筛选</label>
                            <input type="text" class="form-input" style="width: 100%; height: 28px;" placeholder="请输入作业单号" value="${inventoryFilter.jobNo}">
                        </div>
                    `;
                } else if (filterType === 'inTime') {
                    content = `
                        <div class="filter-popup-content">
                            <label style="font-size: 12px; color: #666; font-weight: 500;">入仓时间</label>
                            <input type="date" class="form-input" style="width: 100%; height: 28px;" value="${inventoryFilter.inTime}">
                        </div>
                    `;
                }

                filterPopup.innerHTML = `
                    ${content}
                    <div class="filter-popup-footer">
                        <button class="btn-outline-action" id="reset-header-filter" style="padding: 2px 10px; height: 24px; font-size: 11px;">重置</button>
                        <button class="btn-primary-rect" id="confirm-header-filter" style="padding: 2px 10px; margin-left: 0; height: 24px; font-size: 11px; background-color: #1890ff;">确定</button>
                    </div>
                `;

                filterPopup.classList.add('active');

                const closePopup = () => filterPopup.classList.remove('active');

                filterPopup.querySelector('#confirm-header-filter').onclick = () => {
                    const input = filterPopup.querySelector('input');
                    const activeTab = container.querySelector('.operation-header-tabs .op-tab.active').getAttribute('data-tab');
                    if (filterType === 'jobNo') inventoryFilter.jobNo = input.value;
                    if (filterType === 'inTime') inventoryFilter.inTime = input.value;

                    closePopup();
                    pageContent.innerHTML = renderInventoryQuery(activeTab);
                    bindInventoryEvents();
                };

                filterPopup.querySelector('#reset-header-filter').onclick = (e) => {
                    e.stopPropagation();
                    const activeTab = container.querySelector('.operation-header-tabs .op-tab.active').getAttribute('data-tab');
                    if (filterType === 'jobNo') inventoryFilter.jobNo = '';
                    if (filterType === 'inTime') inventoryFilter.inTime = '';

                    closePopup();
                    pageContent.innerHTML = renderInventoryQuery(activeTab);
                    bindInventoryEvents();
                };
            });
        });

        // Click outside to close
        const handleOutsideClick = (e) => {
            if (filterPopup.classList.contains('active') && !filterPopup.contains(e.target) && !e.target.classList.contains('header-filter-btn')) {
                filterPopup.classList.remove('active');
            }
        };
        document.removeEventListener('mousedown', handleOutsideClick);
        document.addEventListener('mousedown', handleOutsideClick);
    }
}

function renderPage(pageId) {
    const pageTabs = document.querySelector('.page-tabs');
    if (pageId === 'inbound-management') {
        if (pageTabs) pageTabs.style.display = 'none';
    } else {
        if (pageTabs) pageTabs.style.display = 'flex';
    }

    let html = '';
    if (pageId === 'inventory-query' || pageId === 'warehouse') {
        html = renderInventoryQuery();
    } else if (pageId === 'in-out-records') {
        html = renderInOutRecords();
    } else if (pageId === 'packing-task') {
        html = renderPackingTask();
    } else if (pageId === 'inbound-management') {
        html = renderInboundManagement();
    } else {
        html = `<div style="padding: 20px; text-align: center; color: #999;">
                        <i class="fas fa-tools" style="font-size: 48px; margin-bottom: 20px;"></i>
                        <h2>${pageId} 页面正在建设 in progress...</h2>
                    </div>`;
    }
    pageContent.innerHTML = html;

    if (pageId === 'packing-task') {
        bindPackingEvents();
    } else if (pageId === 'inbound-management') {
        bindInboundManagementEvents();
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


function renderInboundManagement() {
    return renderInboundPageWithConfig('inbound-management', false);
}

function renderInboundPageWithConfig(pageId, isDesignMode) {
    return `
        <div class="inbound-mgmt-container ${isDesignMode ? 'design-mode' : ''}">
            <!-- Breadcrumb Tabs (Skip in design mode or show as static) -->
            ${isDesignMode ? '' : `
            <div class="operation-header-tabs">
                <div class="op-tab">首页</div>
                <div class="op-tab">海运委托 <i class="fas fa-times"></i></div>
                <div class="op-tab">入仓管理 <i class="fas fa-times"></i></div>
                <div class="op-tab active">入仓登记 <i class="fas fa-times"></i></div>
            </div>
            `}

            <div class="inbound-content-wrapper">
                <!-- Header Toolbar -->
                <div class="inbound-header-toolbar">
                    <div class="order-no-group">
                        <label>入仓单号</label>
                        <input type="text" class="form-input" placeholder="无输入时，将自动生成" style="width: 200px;">
                    </div>
                    <div class="action-buttons-right">
                        ${isDesignMode ? '' : `<button class="btn-icon-design" id="open-form-design" title="表单设计"><i class="fas fa-sliders-h"></i></button>`}
                        <button class="btn-blue-action" style="padding: 5px 15px;">入仓</button>
                        <button class="btn-blue-action" style="padding: 5px 15px;">保存</button>
                        <button class="btn-outline-action" style="padding: 5px 15px; border-color: #d9d9d9; color: #666;">返回</button>
                    </div>
                </div>

                <!-- Basic Information Section -->
                <div class="info-section">
                    <div class="section-title">基本信息</div>
                    <div class="section-form grid-3">
                        ${renderFieldItem(pageId, 'customer', `<select class="form-select full-width"><option>请选择</option></select>`, isDesignMode)}
                        ${renderFieldItem(pageId, 'salesman', `<select class="form-select full-width"><option>请选择</option></select>`, isDesignMode)}
                        ${renderFieldItem(pageId, 'refNo', `<input type="text" class="form-input full-width" placeholder="请输入">`, isDesignMode)}
                    </div>
                </div>

                <!-- Inbound Information Section -->
                <div class="info-section">
                    <div class="section-title">入仓信息</div>
                    <div class="section-form flex-layout">
                        <div class="form-column" style="flex: 2;">
                            ${renderFieldItem(pageId, 'warehouse', `<select class="form-select full-width" style="color: #333;"><option>广州机场仓</option></select>`, isDesignMode)}
                            ${renderFieldItem(pageId, 'inboundTime', `
                                <div class="date-input-wrapper">
                                    <input type="text" class="form-input full-width" placeholder="选择日期时间">
                                    <i class="far fa-calendar-alt"></i>
                                </div>
                            `, isDesignMode)}
                            ${renderFieldItem(pageId, 'deliveryMethod', `
                                <div class="tab-buttons">
                                    <button class="tab-btn">客户自送</button>
                                    <button class="tab-btn active">自选快递</button>
                                    <button class="tab-btn">上门提货</button>
                                </div>
                            `, isDesignMode)}
                            ${renderFieldItem(pageId, 'trackingNo', `
                                <div class="input-with-counter">
                                    <input type="text" class="form-input full-width" placeholder="请输入">
                                    <span class="counter">0 / 30</span>
                                </div>
                            `, isDesignMode)}
                        </div>

                        <div class="form-column" style="flex: 3;">
                            ${renderFieldItem(pageId, 'remarks', `
                                <div class="textarea-wrapper">
                                    <textarea class="form-textarea full-width" placeholder="请输入" style="height: 100px;"></textarea>
                                    <span class="counter">0 / 255</span>
                                </div>
                            `, isDesignMode)}
                            ${renderFieldItem(pageId, 'courier', `
                                <select class="form-select full-width">
                                    <option>请选择</option>
                                </select>
                            `, isDesignMode)}
                        </div>

                        <div class="form-column" style="flex: 1.5; padding-left: 20px;">
                            <div class="checkbox-group">
                                <label><input type="checkbox"> 无码图片</label>
                                <label><input type="checkbox"> 业务员可见</label>
                            </div>
                            <div class="attachment-link" style="margin-top: 10px;">
                                <i class="fas fa-paperclip" style="color: #1890ff;"></i> <span style="color: #1890ff; cursor: pointer;">附件</span>
                            </div>
                            <div class="checkbox-group" style="margin-top: 15px;">
                                <label><input type="checkbox"> 有码图片</label>
                            </div>
                            <div class="attachment-link" style="margin-top: 10px;">
                                <i class="fas fa-paperclip" style="color: #1890ff;"></i> <span style="color: #1890ff; cursor: pointer;">附件</span>
                            </div>
                        </div>
                    </div>
                </div>


                <!-- Abnormal Report Toggle -->
                <div class="abnormal-toggle-row">
                    <span>异常报告</span>
                    <div class="switch">
                        <input type="checkbox">
                        <span class="slider"></span>
                    </div>
                </div>

                <!-- Cargo Information Section -->
                <div class="cargo-section">
                    <div class="cargo-toolbar">
                        <div class="cargo-tabs">
                            <div class="cargo-tab active">货物信息</div>
                            <button class="btn-outline-small">导入</button>
                            <button class="btn-outline-small">导出</button>
                            <label style="margin-left: 10px; display: flex; align-items: center; gap: 5px;">
                                <input type="checkbox" id="bare-cargo-check"> 按裸货入库 <i class="far fa-question-circle" style="color: #ccc;"></i>
                            </label>
                        </div>
                        <div class="cargo-actions-right">
                            <i class="fas fa-cog" style="color: #999; cursor: pointer;"></i>
                        </div>
                    </div>

                    <div class="cargo-table-wrapper" id="cargo-table-container">
                        <table class="cargo-table">
                            <thead>
                                <tr>
                                    <th style="width: 40px;">#</th>
                                    <th style="width: 80px;">操作</th>
                                    <th style="width: 100px;">唛头</th>
                                    <th style="width: 150px;">品名</th>
                                    <th style="width: 80px;">件数</th>
                                    <th style="width: 80px;">长 (CM)</th>
                                    <th style="width: 80px;">宽 (CM)</th>
                                    <th style="width: 80px;">高 (CM)</th>
                                    <th style="width: 80px;">单件体积</th>
                                    <th style="width: 80px;">单件重量</th>
                                    <th style="width: 100px;">单件内装数量</th>
                                    <th style="width: 100px;">总内装数量</th>
                                    <th style="width: 100px;">总体积</th>
                                    <th style="width: 100px;">总重量</th>
                                    <th style="width: 100px;">货物重量</th>
                                    <th style="width: 80px;">跟单图片</th>
                                    <th style="width: 80px;">商品图片</th>
                                    <th style="width: 120px;">英文品名</th>
                                    <th style="width: 100px;">货物类别</th>
                                    <th style="width: 80px;">库位</th>
                                    <th style="width: 120px;">备注</th>
                                    <th style="width: 150px;">快递子单号</th>
                                    <th style="width: 150px;">入仓子编号</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>1</td>
                                    <td class="row-actions-cell">
                                        <i class="fas fa-plus-circle"></i>
                                        <i class="far fa-copy"></i>
                                        <i class="far fa-trash-alt"></i>
                                    </td>
                                    <td>*</td>
                                    <td></td>
                                    <td>5</td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td>10</td>
                                    <td>50</td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                                ${Array(5).fill(0).map((_, i) => `
                                    <tr>
                                        <td>${i + 2}</td>
                                        <td class="row-actions-cell">
                                            <i class="fas fa-plus-circle"></i>
                                            <i class="far fa-copy"></i>
                                            <i class="far fa-trash-alt"></i>
                                        </td>
                                        <td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Job Registration Section -->
                <div class="job-registration-section">
                    <div class="job-header">
                        <span class="active">作业登记</span>
                        <i class="far fa-edit" style="color: #1890ff; font-size: 12px; margin-left: 5px;"></i>
                        <span class="link" style="margin-left: 15px;">设置作业指令</span>
                    </div>
                    <div class="job-content">
                        <div class="job-table-placeholder">
                            <table class="simple-table">
                                <thead>
                                    <tr>
                                        <th>作业项</th>
                                        <th>完成</th>
                                        <th>操作人</th>
                                        <th>操作时间</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colspan="4" style="text-align: center; color: #999; padding: 40px 0;">
                                            <img src="https://img.icons8.com/ios/50/999999/empty-box.png" style="width: 30px; opacity: 0.5; margin-bottom: 10px;"><br>
                                            暂无数据
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="job-remarks">
                            <div class="remarks-column">
                                <label>库作业备注</label>
                                <textarea class="form-textarea" placeholder="请输入" style="height: 80px;"></textarea>
                            </div>
                            <div class="remarks-column">
                                <label>作业附件</label>
                                <div class="attachment-link">
                                    <i class="fas fa-paperclip" style="color: #1890ff;"></i> <span style="color: #1890ff; cursor: pointer;">附件</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <footer class="inbound-footer">
                @ 2025 深圳运物云物流科技有限公司
            </footer>
        </div>
    `;
}

function bindInboundManagementEvents() {
    const container = document.querySelector('.inbound-mgmt-container');
    if (!container) return;

    // 到仓方式 tab switch
    const tabBtns = container.querySelectorAll('.tab-buttons .tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Handle return button
    const backBtn = container.querySelector('.btn-outline-action');
    if (backBtn && backBtn.textContent.trim() === '返回') {
        backBtn.addEventListener('click', () => {
            renderPage('inventory-query');
        });
    }

    // Abnormal switch
    const switchInput = container.querySelector('.switch input');
    if (switchInput) {
        switchInput.addEventListener('change', (e) => {
            console.log('Abnormal report:', e.target.checked);
        });
    }

    // Bare Cargo Toggle
    const bareCargoCheck = container.querySelector('#bare-cargo-check');
    const tableContainer = container.querySelector('#cargo-table-container');
    if (bareCargoCheck && tableContainer) {
        // Initial render
        tableContainer.innerHTML = renderCargoTable(false);

        bareCargoCheck.addEventListener('change', (e) => {
            tableContainer.innerHTML = renderCargoTable(e.target.checked);
        });
    }

    // Character Counters
    const counterInputs = [
        { input: container.querySelector('.input-with-counter input'), limit: 30 },
        { input: container.querySelector('.textarea-wrapper textarea'), limit: 255 }
    ];

    counterInputs.forEach(item => {
        if (item.input) {
            const counterSpan = item.input.parentElement.querySelector('.counter');
            item.input.addEventListener('input', () => {
                const length = item.input.value.length;
                if (counterSpan) counterSpan.textContent = `${length} / ${item.limit}`;
                if (length > item.limit) {
                    item.input.style.borderColor = 'red';
                } else {
                    item.input.style.borderColor = '';
                }
            });
        }
    });

    // Cargo Table Interactions
    const cargoTableBody = container.querySelector('.cargo-table tbody');
    if (cargoTableBody) {
        cargoTableBody.addEventListener('click', (e) => {
            const target = e.target;
            const tr = target.closest('tr');
            if (!tr) return;

            // Add Row
            if (target.classList.contains('fa-plus-circle')) {
                const newRow = tr.cloneNode(true);
                // Clear inputs in next step or keep values? Original UI usually clears or increments.
                // For simplified demo, clear some key fields.
                newRow.querySelectorAll('input').forEach(input => input.value = '');
                // Clear non-input text cells except # and static ones
                Array.from(newRow.cells).forEach((cell, idx) => {
                    if (idx > 1 && !cell.querySelector('input') && !cell.querySelector('i')) {
                        cell.textContent = '';
                    }
                });
                tr.after(newRow);
                updateRowIndices(cargoTableBody);
            }

            // Copy Row
            if (target.classList.contains('fa-copy')) {
                const newRow = tr.cloneNode(true);
                tr.after(newRow);
                updateRowIndices(cargoTableBody);
            }

            // Delete Row
            if (target.classList.contains('fa-trash-alt')) {
                if (cargoTableBody.querySelectorAll('tr').length > 1) {
                    tr.remove();
                    updateRowIndices(cargoTableBody);
                } else {
                    alert('至少保留一条货物信息');
                }
            }
        });

        // Automatic Calculation: Pieces * Inner Qty = Total Inner Qty
        cargoTableBody.addEventListener('input', (e) => {
            const tr = e.target.closest('tr');
            if (!tr) return;

            // In actual implementation these would be inputs. 
            // My template has some text cells and some input cells.
            // Let's make sure 'Pieces' (idx 4) and 'Inner Qty' (idx 10) are handled.
            // Indexing based on my template: 
            // 0:#, 1:Actions, 2:Mark, 3:Name, 4:Pieces, 5-7:LWH, 8:UnitVol, 9:UnitWeight, 10:InnerQty, 11:TotalInnerQty...

            const cellPieces = tr.cells[4];
            const cellInnerQty = tr.cells[10];
            const cellTotalInnerQty = tr.cells[11];

            let pieces = parseFloat(cellPieces.innerText || 0);
            let innerQty = parseFloat(cellInnerQty.innerText || 0);

            // If they were inputs, we'd use .value. In my placeholder they are text.
            // Let's add support for both just in case.
            const inputPieces = cellPieces.querySelector('input');
            const inputInnerQty = cellInnerQty.querySelector('input');

            if (inputPieces) pieces = parseFloat(inputPieces.value || 0);
            if (inputInnerQty) innerQty = parseFloat(inputInnerQty.value || 0);

            const total = pieces * innerQty;
            const inputTotal = cellTotalInnerQty.querySelector('input');
            if (inputTotal) {
                inputTotal.value = isNaN(total) ? 0 : total;
            } else {
                cellTotalInnerQty.textContent = isNaN(total) ? 0 : total;
            }
        });
        // --- Form Design Functionality ---
        const designBtn = container.querySelector('#open-form-design');
        if (designBtn) {
            designBtn.addEventListener('click', () => {
                openFormDesignModal('inbound-management');
            });
        }

        function updateRowIndices(tbody) {
            tbody.querySelectorAll('tr').forEach((row, idx) => {
                row.cells[0].textContent = idx + 1;
            });
        }
    }
}

function openFormDesignModal(pageId) {
    let modal = document.getElementById('form-design-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'form-design-modal';
        modal.className = 'modal-overlay';
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div class="design-modal">
            <div class="design-modal-header">
                <div class="design-modal-title">表单设计</div>
                <div class="design-modal-actions">
                    <button class="btn-design-action primary" id="save-design"><i class="fas fa-save"></i> 保存</button>
                    <button class="btn-design-action" id="reset-design"><i class="fas fa-redo"></i> 还原</button>
                    <button class="btn-design-action" id="close-design"><i class="fas fa-times"></i> 关闭</button>
                </div>
            </div>
            <div class="design-modal-content">
                <div class="design-form-preview">
                    ${renderInboundPageWithConfig(pageId, true)}
                </div>
            </div>
        </div>
        <div class="config-popup" id="field-config-popup">
            <div class="config-popup-header">
                <h3 id="config-field-label">字段名称</h3>
                <i class="fas fa-times" style="cursor: pointer;" id="close-config"></i>
            </div>
            <div class="config-popup-content">
                <div class="config-row">
                    <div class="config-label">显示/编辑设置</div>
                    <label><input type="radio" name="display-set" value="editable"> 可编辑</label>
                    <label style="margin-left:10px;"><input type="radio" name="display-set" value="readonly"> 仅查看</label>
                    <label style="margin-left:10px;"><input type="radio" name="display-set" value="hidden"> 隐藏</label>
                </div>
                <div class="config-row">
                    <div class="config-label">必填</div>
                    <input type="checkbox" id="config-required">
                </div>
                <div class="config-row">
                    <div class="config-label">背景颜色</div>
                    <input type="color" id="config-bg-color" value="#ffffff" style="width: 50px;">
                </div>
            </div>
            <div class="config-popup-footer">
                <button class="btn-config-submit" id="confirm-config">确认</button>
            </div>
        </div>
    `;

    modal.classList.add('active');

    const closeBtn = modal.querySelector('#close-design');
    closeBtn.onclick = () => modal.classList.remove('active');

    const saveBtn = modal.querySelector('#save-design');
    saveBtn.onclick = () => {
        modal.classList.remove('active');
        renderPage(pageId);
    };

    const resetBtn = modal.querySelector('#reset-design');
    resetBtn.onclick = () => {
        Object.keys(pageConfigs[pageId]).forEach(key => {
            pageConfigs[pageId][key].visible = true;
            pageConfigs[pageId][key].editable = true;
            pageConfigs[pageId][key].required = (key === 'warehouse');
        });
        modal.querySelector('.design-form-preview').innerHTML = renderInboundPageWithConfig(pageId, true);
        bindDesignPreviewClicks(modal, pageId);
    };

    bindDesignPreviewClicks(modal, pageId);
}

function bindDesignPreviewClicks(modal, pageId) {
    const fields = modal.querySelectorAll('.field-design-wrapper');
    const popup = modal.querySelector('#field-config-popup');

    fields.forEach(field => {
        field.onclick = (e) => {
            e.stopPropagation();
            const fieldId = field.getAttribute('data-field-id');
            const cfg = pageConfigs[pageId][fieldId];

            modal.querySelector('#config-field-label').textContent = cfg.label;

            const radios = popup.querySelectorAll('input[name="display-set"]');
            if (!cfg.visible) radios[2].checked = true;
            else if (!cfg.editable) radios[1].checked = true;
            else radios[0].checked = true;

            popup.querySelector('#config-required').checked = cfg.required;

            // Adjust popup position (fixed positioning)
            const rect = field.getBoundingClientRect();
            let top = rect.bottom + 10;
            let left = rect.left;

            // Prevent overflow
            if (left + 380 > window.innerWidth) left = window.innerWidth - 400;
            if (top + 200 > window.innerHeight) top = rect.top - 210;

            popup.style.top = `${top}px`;
            popup.style.left = `${left}px`;
            popup.classList.add('active');

            popup.querySelector('#config-required').checked = cfg.required;
            const bgColorInput = popup.querySelector('#config-bg-color');
            if (bgColorInput) bgColorInput.value = cfg.bgColor || '#ffffff';

            modal.querySelector('#confirm-config').onclick = () => {
                const selected = popup.querySelector('input[name="display-set"]:checked').value;
                cfg.visible = (selected !== 'hidden');
                cfg.editable = (selected === 'editable');
                cfg.required = popup.querySelector('#config-required').checked;
                if (bgColorInput) cfg.bgColor = bgColorInput.value;

                popup.classList.remove('active');

                modal.querySelector('.design-form-preview').innerHTML = renderInboundPageWithConfig(pageId, true);
                bindDesignPreviewClicks(modal, pageId);
            };
        };
    });

    modal.querySelector('#close-config').onclick = () => popup.classList.remove('active');
}

function renderCargoTable(isBare) {
    if (!isBare) {
        return `
            <table class="cargo-table">
                <thead>
                    <tr>
                        <th style="width: 40px;">#</th>
                        <th style="width: 80px;">操作</th>
                        <th style="width: 100px;">唛头</th>
                        <th style="width: 150px;">品名</th>
                        <th style="width: 80px;">件数</th>
                        <th style="width: 80px;">长 (CM)</th>
                        <th style="width: 80px;">宽 (CM)</th>
                        <th style="width: 80px;">高 (CM)</th>
                        <th style="width: 80px;">单件体积</th>
                        <th style="width: 80px;">单件重量</th>
                        <th style="width: 100px;">单件内装数量</th>
                        <th style="width: 100px;">总内装数量</th>
                        <th style="width: 100px;">总体积</th>
                        <th style="width: 100px;">总重量</th>
                        <th style="width: 100px;">货物重量</th>
                        <th style="width: 80px;">跟单图片</th>
                        <th style="width: 80px;">商品图片</th>
                        <th style="width: 120px;">英文品名</th>
                        <th style="width: 100px;">货物类别</th>
                        <th style="width: 80px;">库位</th>
                        <th style="width: 120px;">备注</th>
                        <th style="width: 150px;">快递子单号</th>
                        <th style="width: 150px;">入仓子编号</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td class="row-actions-cell">
                            <i class="fas fa-plus-circle"></i>
                            <i class="far fa-copy"></i>
                            <i class="far fa-trash-alt"></i>
                        </td>
                        <td>*</td>
                        <td><input type="text" class="table-input" value=""></td>
                        <td><input type="number" class="table-input" value="5"></td>
                        <td><input type="number" class="table-input" value=""></td>
                        <td><input type="number" class="table-input" value=""></td>
                        <td><input type="number" class="table-input" value=""></td>
                        <td></td>
                        <td></td>
                        <td><input type="number" class="table-input" value="10"></td>
                        <td><input type="number" class="table-input" value="50" readonly></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    ${Array(2).fill(0).map((_, i) => `
                        <tr>
                            <td>${i + 2}</td>
                            <td class="row-actions-cell">
                                <i class="fas fa-plus-circle"></i>
                                <i class="far fa-copy"></i>
                                <i class="far fa-trash-alt"></i>
                            </td>
                            <td></td><td><input type="text" class="table-input"></td><td><input type="number" class="table-input"></td><td><input type="number" class="table-input"></td><td><input type="number" class="table-input"></td><td><input type="number" class="table-input"></td><td></td><td></td><td><input type="number" class="table-input"></td><td><input type="number" class="table-input" readonly></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } else {
        return `
            <table class="cargo-table">
                <thead>
                    <tr>
                        <th style="width: 40px;">#</th>
                        <th style="width: 80px;">操作</th>
                        <th style="width: 150px;">SKU NO</th>
                        <th style="width: 150px;">*品名</th>
                        <th style="width: 80px;">*件数</th>
                        <th style="width: 100px;">商品图片</th>
                        <th style="width: 120px;">英文品名</th>
                        <th style="width: 100px;">品牌</th>
                        <th style="width: 120px;">货物类别</th>
                        <th style="width: 120px;">库位</th>
                        <th style="width: 120px;">备注</th>
                        <th style="width: 150px;">快递子单号</th>
                        <th style="width: 120px;">海关编码</th>
                        <th style="width: 100px;">申报单价</th>
                        <th style="width: 100px;">申报总价</th>
                        <th style="width: 100px;">规格</th>
                        <th style="width: 100px;">型号</th>
                        <th style="width: 80px;">材质</th>
                        <th style="width: 80px;">用途</th>
                        <th style="width: 150px;">详细描述</th>
                    </tr>
                </thead>
                <tbody>
                    ${Array(3).fill(0).map((_, i) => `
                    <tr>
                        <td>${i + 1}</td>
                        <td class="row-actions-cell">
                            <i class="fas fa-plus-circle"></i>
                            <i class="far fa-copy"></i>
                            <i class="far fa-trash-alt"></i>
                        </td>
                        <td>
                            <div class="table-input-with-btn">
                                <input type="text" class="table-input" readonly>
                                <button class="table-search-btn"><i class="fas fa-search"></i></button>
                            </div>
                        </td>
                        <td><div class="readonly-inner-text"></div></td>
                        <td><div class="readonly-inner-text"></div></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td>
                            <select class="table-select">
                                <option></option>
                            </select>
                        </td>
                        <td>
                            <select class="table-select">
                                <option></option>
                            </select>
                        </td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
}

