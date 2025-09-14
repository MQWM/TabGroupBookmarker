// 保存当前活动标签组
document.getElementById('saveActiveGroup').addEventListener('click', async function() {
  try {
    const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const tabGroups = await chrome.tabGroups.query({});
    
    // 查找当前标签所在的组
    const activeGroup = tabGroups.find(group => group.id === activeTab.groupId);
    
    if (!activeGroup || activeGroup.id === -1) {
      alert('当前标签不属于任何标签组');
      return;
    }
    
    // 获取组内所有标签
    const groupTabs = await chrome.tabs.query({ groupId: activeGroup.id });
    
    // 创建书签文件夹
    const folderName = activeGroup.title || `标签组 ${new Date().toLocaleString()}`;
    const folder = await chrome.bookmarks.create({ title: folderName });
    
    // 为每个标签创建书签
    for (const tab of groupTabs) {
      await chrome.bookmarks.create({
        parentId: folder.id,
        title: tab.title,
        url: tab.url
      });
    }
    
    // 保存成功后自动关闭弹出窗口
    window.close();
  } catch (error) {
    console.error('保存标签组失败:', error);
    alert('保存标签组失败，请重试');
  }
});

// 保存所有标签组
document.getElementById('saveAllGroups').addEventListener('click', async function() {
  try {
    const tabGroups = await chrome.tabGroups.query({});
    
    if (tabGroups.length === 0) {
      alert('没有找到任何标签组');
      return;
    }
    
    let savedCount = 0;
    
    for (const group of tabGroups) {
      // 获取组内所有标签
      const groupTabs = await chrome.tabs.query({ groupId: group.id });
      
      if (groupTabs.length > 0) {
        // 创建书签文件夹
        const folderName = group.title || `标签组 ${group.id}`;
        const folder = await chrome.bookmarks.create({ title: folderName });
        
        // 为每个标签创建书签
        for (const tab of groupTabs) {
          if (tab.url.startsWith('http')) { // 只保存网页标签
            await chrome.bookmarks.create({
              parentId: folder.id,
              title: tab.title,
              url: tab.url
            });
          }
        }
        
        savedCount++;
      }
    }
    
    // 保存成功后自动关闭弹出窗口
    window.close();
  } catch (error) {
    console.error('保存标签组失败:', error);
    alert('保存标签组失败，请重试');
  }
});