// 读取本地存储的学习数据，无数据则初始化空数组
let studyData = JSON.parse(localStorage.getItem("studyRecord")) || [];
const form = document.getElementById("studyForm");
const skillBox = document.getElementById("skillBox");
let pieChart, lineChart;

// 页面加载完成初始化图表、技能树
window.onload = ()=>{
    renderSkillTree();
    initChart();
}

// 表单提交保存数据
form.addEventListener("submit", function(e){
    e.preventDefault();
    const sub = document.getElementById("subject").value;
    const hour = Number(document.getElementById("hour").value);
    const rate = Number(document.getElementById("skillRate").value);
    // 组装单条记录
    const record = {
        subject: sub,
        hour: hour,
        skillRate: rate,
        date: new Date().toLocaleDateString()
    }
    studyData.push(record);
    // 存入本地存储
    localStorage.setItem("studyRecord", JSON.stringify(studyData));
    // 刷新页面展示
    renderSkillTree();
    initChart();
    // 清空输入框
    form.reset();
    alert("学习记录保存成功！");
})

// 渲染技能树模块
function renderSkillTree(){
    skillBox.innerHTML = "";
    // 去重统计每个科目最新进度
    let skillMap = {};
    studyData.forEach(item=>{
        skillMap[item.subject] = item.skillRate;
    })
    for(let key in skillMap){
        let div = document.createElement("div");
        div.className = "skill-item";
        div.innerHTML = `<strong>${key}</strong> 掌握进度：${skillMap[key]}%`;
        skillBox.appendChild(div);
    }
}

// 初始化图表
function initChart(){
    // 销毁旧图表防止重叠
    if(pieChart) pieChart.destroy();
    if(lineChart) lineChart.destroy();

    // 统计各科总时长
    let subTotal = {};
    studyData.forEach(item=>{
        if(subTotal[item.subject]){
            subTotal[item.subject] += item.hour;
        }else{
            subTotal[item.subject] = item.hour;
        }
    })
    const subList = Object.keys(subTotal);
    const hourList = Object.values(subTotal);

    // 饼图：各科时长占比
    const pieDom = document.getElementById("pieChart");
    pieChart = new Chart(pieDom, {
        type: "pie",
        data:{
            labels: subList,
            datasets: [{data: hourList}]
        }
    })

    // 折线图：每日学习时长
    const lineDom = document.getElementById("lineChart");
    const dateList = studyData.map(i=>i.date);
    const allHour = studyData.map(i=>i.hour);
    lineChart = new Chart(lineDom, {
        type: "line",
        data:{
            labels: dateList,
            datasets: [{label:"当日学习时长", data:allHour, borderColor:"#3182ce"}]
        }
    })
}
