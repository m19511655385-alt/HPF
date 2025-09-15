// 表单处理脚本

// 初始化函数，在DOM加载完成后执行
function initContactForm() {
    // 获取表单元素
    const contactForm = document.querySelector('#contact form');
    if (!contactForm) return;

    // 为表单添加提交事件监听器
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // 阻止表单默认提交
        
        // 获取表单数据
        const formData = getFormData(contactForm);
        
        // 验证表单数据
        if (!validateFormData(formData)) {
            showFeedback('请填写所有必填字段', false);
            return;
        }
        
        // 存储表单数据
        storeFormData(formData);
        
        // 显示成功反馈
        showFeedback('您的信息已成功提交，我们将尽快与您联系！', true);
        
        // 重置表单
        contactForm.reset();
    });
}

// 获取表单数据
function getFormData(form) {
    const formData = {
        companyName: form.querySelector('input[placeholder="请输入公司名称"]').value.trim(),
        contactPerson: form.querySelector('input[placeholder="请输入联系人姓名"]').value.trim(),
        phone: form.querySelector('input[placeholder="请输入联系电话"]').value.trim(),
        email: form.querySelector('input[placeholder="请输入电子邮箱"]').value.trim(),
        exhibitionArea: form.querySelector('select').value,
        message: form.querySelector('textarea').value.trim(),
        submitTime: new Date().toISOString()
    };
    
    return formData;
}

// 验证表单数据
function validateFormData(formData) {
    return formData.companyName && 
           formData.contactPerson && 
           formData.phone && 
           formData.email && 
           validateEmail(formData.email);
}

// 验证邮箱格式
function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
}

// 存储表单数据到localStorage
function storeFormData(formData) {
    // 获取已存储的表单数据
    const storedData = JSON.parse(localStorage.getItem('contactFormData') || '[]');
    
    // 添加新数据
    storedData.push(formData);
    
    // 保存回localStorage
    localStorage.setItem('contactFormData', JSON.stringify(storedData));
    
    // 打印到控制台，方便调试查看
    console.log('表单数据已存储:', formData);
}

// 显示反馈信息
function showFeedback(message, isSuccess) {
    // 检查是否已存在反馈模块
    let feedbackModule = document.querySelector('#form-feedback');
    
    // 如果不存在，创建一个新的
    if (!feedbackModule) {
        feedbackModule = document.createElement('div');
        feedbackModule.id = 'form-feedback';
        feedbackModule.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 z-50 p-4 rounded-lg shadow-lg max-w-md w-full transition-all duration-300 opacity-0 translate-y-[-20px]';
        document.body.appendChild(feedbackModule);
    }
    
    // 设置反馈模块内容和样式
    feedbackModule.innerHTML = `
        <div class="flex items-center">
            <i class="fa ${isSuccess ? 'fa-check-circle text-green-500' : 'fa-exclamation-circle text-red-500'} text-xl mr-2"></i>
            <p class="${isSuccess ? 'text-green-700' : 'text-red-700'} font-medium">${message}</p>
        </div>
    `;
    
    // 根据成功或失败设置背景色
    feedbackModule.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 z-50 p-4 rounded-lg shadow-lg max-w-md w-full transition-all duration-300';
    feedbackModule.classList.add(isSuccess ? 'bg-green-100' : 'bg-red-100');
    
    // 显示反馈模块
    setTimeout(() => {
        feedbackModule.classList.add('opacity-100');
        feedbackModule.classList.remove('translate-y-[-20px]');
    }, 10);
    
    // 3秒后自动隐藏
    setTimeout(() => {
        feedbackModule.classList.remove('opacity-100');
        feedbackModule.classList.add('translate-y-[-20px]');
        
        // 动画结束后移除元素
        setTimeout(() => {
            if (document.body.contains(feedbackModule)) {
                document.body.removeChild(feedbackModule);
            }
        }, 300);
    }, 3000);
}

// 为了方便查看存储的数据，添加一个调试函数（可以在控制台调用）
function viewStoredContactData() {
    const storedData = JSON.parse(localStorage.getItem('contactFormData') || '[]');
    console.log('已存储的表单数据:', storedData);
    return storedData;
}

// 将调试函数绑定到window对象，以便在控制台调用
window.viewStoredContactData = viewStoredContactData;

// 当DOM加载完成后初始化表单处理
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
} else {
    initContactForm();
}