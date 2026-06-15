// test
import { useState } from 'react';

export default function ExamManagementPage() {
  const [page, setPage] = useState('list');
  const [activeTab, setActiveTab] = useState('线上考试');
  const [examMode, setExamMode] = useState('create');
  const [selectedExam, setSelectedExam] = useState(null);
  const examList = [
    {
      id: 1,
      type: '线上考试',
      name: '安全生产条例线上考试',
      startTime: '2026-05-21 09:00',
      endTime: '2026-05-21 11:00',
      workshop: '炼钢一车间',
      courseContent: '安全生产条例重点条款学习与考试',
      teacher: '李娟',
      total: 100,
      status: '进行中',
      creator: '李娟',
      time: '2026-05-21 16:04',
    },
    {
      id: 2,
      type: '实操考试',
      name: '叉车实操考试',
      startTime: '2026-05-19 08:30',
      endTime: '2026-05-19 10:30',
      workshop: '炼铁车间',
      courseContent: '叉车安全检查、起步、行驶、停车实操考核',
      teacher: '王凯',
      total: 100,
      status: '待录入成绩',
      creator: '王凯',
      time: '2026-05-19 09:20',
    },
    {
      id: 3,
      type: '口试考试',
      name: '岗位安全口试',
      startTime: '2026-05-16 10:00',
      endTime: '2026-05-16 11:00',
      workshop: '焦化车间',
      courseContent: '岗位安全职责、风险辨识和应急处置口试',
      teacher: '赵敏',
      total: 100,
      status: '已完成',
      creator: '赵敏',
      time: '2026-05-16 11:30',
    },
    {
      id: 4,
      type: '实操考试',
      name: '起重机操作实操考试',
      startTime: '2026-05-12 07:30',
      endTime: '2026-05-12 09:30',
      workshop: '动力车间',
      courseContent: '起重机吊装前检查、吊运路线和操作规范',
      teacher: '陈龙',
      total: 100,
      status: '待录入成绩',
      creator: '陈龙',
      time: '2026-05-12 08:00',
    },
    {
      id: 5,
      type: '线上考试',
      name: '消防安全知识考试',
      startTime: '2026-05-08 13:00',
      endTime: '2026-05-08 15:00',
      workshop: '烧结车间',
      courseContent: '消防设施使用、初起火灾处置与疏散知识',
      teacher: '刘洋',
      total: 100,
      status: '已结束',
      creator: '刘洋',
      time: '2026-05-08 13:45',
    },
  ];

  const orgTree = [
    {
      name: '生产制造中心',
      children: [
        {
          name: '炼钢一车间',
          posts: ['炉前工', '行车工', '连铸工', '精炼工'],
        },
        {
          name: '炼钢二车间',
          posts: ['转炉工', '加料工', '质检员'],
        },
        {
          name: '炼铁车间',
          posts: ['高炉工', '喷煤工', '槽下工'],
        },
        {
          name: '烧结车间',
          posts: ['烧结工', '配料工'],
        },
      ],
    },
    {
      name: '设备保障中心',
      children: [
        {
          name: '动力车间',
          posts: ['锅炉工', '电气维修工'],
        },
        {
          name: '机修车间',
          posts: ['钳工', '焊工'],
        },
      ],
    },
    {
      name: '能源环保中心',
      children: [
        {
          name: '焦化车间',
          posts: ['焦炉工', '煤气工'],
        },
        {
          name: '环保车间',
          posts: ['环保巡检员', '脱硫操作工'],
        },
      ],
    },
  ];

  const tagColor = {
    线上考试: 'bg-blue-100 text-blue-700',
    实操考试: 'bg-orange-100 text-orange-700',
    口试考试: 'bg-purple-100 text-purple-700',
  };

  const statusColor = {
    进行中: 'bg-emerald-100 text-emerald-700',
    待录入成绩: 'bg-amber-100 text-amber-700',
    已完成: 'bg-slate-100 text-slate-700',
    已结束: 'bg-gray-100 text-gray-600',
  };

  const examUsers = [
    {
      id: 1,
      name: '张三',
      result: '合格',
    },
    {
      id: 2,
      name: '李四',
      result: '不合格',
    },
    {
      id: 3,
      name: '王五',
      result: '',
    },
    {
      id: 4,
      name: '赵六',
      result: '',
    },
  ];
  const filteredExamList = examList.filter((item) => item.type === activeTab);
  const openCreateExam = () => {
    setExamMode('create');
    setSelectedExam(null);
    setPage('createExam');
  };
  const openViewExam = (exam) => {
    setExamMode('view');
    setSelectedExam(exam);
    setPage('createExam');
  };
  const isViewMode = examMode === 'view';

  if (page === 'createExam') {
    return (
      <div className="bg-[#f5f7fb] min-h-screen p-5 font-sans text-[#1f2937]">
        <div className="flex gap-4 h-[92vh]">
          {/* 左侧组织树 */}
          <div className="w-[280px] bg-white rounded-2xl shadow-sm border border-[#e5e7eb] overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-[#eef1f5] flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold">组织架构</div>
                <div className="text-xs text-gray-500 mt-1">
                  按车间查看考试管理
                </div>
              </div>

              <div className="w-9 h-9 rounded-xl bg-[#2563eb] text-white flex items-center justify-center text-lg">
                ☰
              </div>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto flex-1">
              {orgTree.map((group, index) => (
                <div
                  key={index}
                  className="border border-[#edf1f5] rounded-xl overflow-hidden"
                >
                  <div className="bg-[#f8fafc] px-4 py-3 text-sm font-semibold text-[#111827] flex items-center justify-between">
                    <span>{group.name}</span>
                    <span className="text-gray-400">▾</span>
                  </div>

                  <div className="p-2 space-y-1 bg-white">
                    {group.children.map((item, idx) => (
                      <div key={idx} className="rounded-xl overflow-hidden">
                        <button
                          type="button"
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center justify-between ${
                            item.name === '炼钢一车间'
                              ? 'bg-[#2563eb] text-white shadow-sm'
                              : 'text-[#374151] hover:bg-[#eff6ff] hover:text-[#2563eb]'
                          }`}
                        >
                          <span>{item.name}</span>
                          <span className="text-xs opacity-70">▾</span>
                        </button>

                        <div className="ml-4 mt-1 border-l border-[#e5e7eb] pl-3 space-y-1">
                          {item.posts.map((post, postIndex) => (
                            <button
                              key={postIndex}
                              type="button"
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all duration-200 ${
                                post === '炉前工'
                                  ? 'bg-[#eff6ff] text-[#2563eb] font-medium'
                                  : 'text-[#6b7280] hover:bg-[#f8fafc] hover:text-[#2563eb]'
                              }`}
                            >
                              {post}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 创建考试页面 */}
          <div key={examMode} className="flex-1 overflow-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-[#e5e7eb] overflow-hidden">
              <div className="px-6 py-5 border-b border-[#eef1f5] flex items-center justify-between">
                <div className="text-[28px] font-bold text-[#111827]">
                  {isViewMode ? '考试详情' : '创建考试'}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPage('list')}
                    className="px-5 py-2 rounded-xl border border-[#dbe1ea] text-gray-700 hover:bg-gray-50 transition"
                  >
                    返回
                  </button>

                  {!isViewMode && (
                    <button
                      type="button"
                      className="px-6 py-2 rounded-xl bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition"
                    >
                      提交成绩
                    </button>
                  )}
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* 考试详情 */}
                <div className="border border-[#e5e7eb] rounded-2xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#eef1f5] bg-[#fafbfd] text-lg font-semibold">
                    考试详情
                  </div>

                  <div className="p-5 grid grid-cols-2 gap-5">
                    <div>
                      <div className="text-sm text-gray-600 mb-2">考试名称</div>
                      <input
                        readOnly={isViewMode}
                        defaultValue={
                          isViewMode ? selectedExam?.name || '' : ''
                        }
                        className={`w-full h-12 px-4 rounded-xl border border-[#dbe1ea] outline-none focus:border-[#2563eb] ${
                          isViewMode ? 'bg-[#f8fafc] text-gray-700' : ''
                        }`}
                        placeholder="请输入考试名称"
                      />
                    </div>

                    <div>
                      <div className="text-sm text-gray-600 mb-2">所属车间</div>
                      <input
                        readOnly={isViewMode}
                        defaultValue={
                          isViewMode
                            ? selectedExam?.workshop || ''
                            : '炼钢一车间 - 炉前工'
                        }
                        className={`w-full h-12 px-4 rounded-xl border border-[#dbe1ea] outline-none focus:border-[#2563eb] ${
                          isViewMode ? 'bg-[#f8fafc] text-gray-700' : ''
                        }`}
                      />
                    </div>

                    <div className="col-span-2">
                      <div className="text-sm text-gray-600 mb-2">课程主要内容</div>
                      <textarea
                        rows={5}
                        readOnly={isViewMode}
                        defaultValue={
                          isViewMode ? selectedExam?.courseContent || '' : ''
                        }
                        className={`w-full px-4 py-3 rounded-xl border border-[#dbe1ea] resize-none outline-none focus:border-[#2563eb] ${
                          isViewMode ? 'bg-[#f8fafc] text-gray-700' : ''
                        }`}
                        placeholder="请输入课程主要内容"
                      />
                    </div>

                    <div>
                      <div className="text-sm text-gray-600 mb-2">开始时间</div>
                      <input
                        readOnly={isViewMode}
                        defaultValue={
                          isViewMode ? selectedExam?.startTime || '' : ''
                        }
                        className={`w-full h-12 px-4 rounded-xl border border-[#dbe1ea] outline-none focus:border-[#2563eb] ${
                          isViewMode ? 'bg-[#f8fafc] text-gray-700' : ''
                        }`}
                        placeholder="请选择开始时间"
                      />
                    </div>

                    <div>
                      <div className="text-sm text-gray-600 mb-2">结束时间</div>
                      <input
                        readOnly={isViewMode}
                        defaultValue={
                          isViewMode ? selectedExam?.endTime || '' : ''
                        }
                        className={`w-full h-12 px-4 rounded-xl border border-[#dbe1ea] outline-none focus:border-[#2563eb] ${
                          isViewMode ? 'bg-[#f8fafc] text-gray-700' : ''
                        }`}
                        placeholder="请选择结束时间"
                      />
                    </div>

                    <div>
                      <div className="text-sm text-gray-600 mb-2">培训讲师</div>
                      <input
                        readOnly={isViewMode}
                        defaultValue={
                          isViewMode ? selectedExam?.teacher || '' : ''
                        }
                        className={`w-full h-12 px-4 rounded-xl border border-[#dbe1ea] outline-none focus:border-[#2563eb] ${
                          isViewMode ? 'bg-[#f8fafc] text-gray-700' : ''
                        }`}
                        placeholder="请输入培训讲师"
                      />
                    </div>
                  </div>
                </div>

                {/* 考试人员 */}
                <div className="border border-[#e5e7eb] rounded-2xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#eef1f5] bg-[#fafbfd] flex items-center justify-between">
                    <div className="text-lg font-semibold">考试人员列表</div>

                    {!isViewMode && (
                      <button
                        type="button"
                        className="px-4 py-2 rounded-xl border border-[#dbe1ea] text-[#2563eb] hover:bg-[#eff6ff] transition"
                      >
                        + 增加人员
                      </button>
                    )}
                  </div>

                  <div className="overflow-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-[#f8fafc] border-b border-[#e5e7eb]">
                        <tr>
                          <th className="px-5 py-4 text-left">序号</th>
                          <th className="px-5 py-4 text-left">姓名</th>
                          <th className="px-5 py-4 text-left">考核结果</th>
                          <th className="px-5 py-4 text-left">操作</th>
                        </tr>
                      </thead>

                      <tbody>
                        {examUsers.map((user, index) => (
                          <tr
                            key={user.id}
                            className="border-b border-[#eef1f5] hover:bg-[#f9fbff]"
                          >
                            <td className="px-5 py-4">{index + 1}</td>
                            <td className="px-5 py-4">{user.name}</td>

                            <td className="px-5 py-4">
                              <select
                                disabled={isViewMode}
                                defaultValue={user.result || '请选择考核结果'}
                                className={`w-[180px] h-10 px-3 rounded-lg border border-[#dbe1ea] bg-white outline-none focus:border-[#2563eb] ${
                                  isViewMode
                                    ? 'bg-[#f8fafc] text-gray-700'
                                    : ''
                                }`}
                              >
                                <option value="请选择考核结果">
                                  {user.result || '请选择考核结果'}
                                </option>
                                <option value="合格">合格</option>
                                <option value="不合格">不合格</option>
                              </select>
                            </td>

                            <td className="px-5 py-4">
                              {!isViewMode && (
                                <button
                                  type="button"
                                  className="text-[#2563eb] hover:text-[#1d4ed8]"
                                >
                                  删除
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f5f7fb] min-h-screen p-5 font-sans text-[#1f2937]">
      <div className="flex gap-4 h-[92vh]">
        {/* 左侧组织树 */}
        <div className="w-[280px] bg-white rounded-2xl shadow-sm border border-[#e5e7eb] overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-[#eef1f5] flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold">组织架构</div>
              <div className="text-xs text-gray-500 mt-1">
                按车间查看考试管理
              </div>
            </div>

            <div className="w-9 h-9 rounded-xl bg-[#2563eb] text-white flex items-center justify-center text-lg">
              ☰
            </div>
          </div>

          <div className="p-4 space-y-4 overflow-y-auto flex-1">
            {orgTree.map((group, index) => (
              <div
                key={index}
                className="border border-[#edf1f5] rounded-xl overflow-hidden"
              >
                <div className="bg-[#f8fafc] px-4 py-3 text-sm font-semibold text-[#111827] flex items-center justify-between">
                  <span>{group.name}</span>
                  <span className="text-gray-400">▾</span>
                </div>

                <div className="p-2 space-y-1 bg-white">
                  {group.children.map((item, idx) => {
                    const active = item.name === '炼钢一车间';

                    return (
                      <div
                        key={idx}
                        className="rounded-xl overflow-hidden"
                      >
                        <button
                          type="button"
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center justify-between ${
                            active
                              ? 'bg-[#2563eb] text-white shadow-sm'
                              : 'text-[#374151] hover:bg-[#eff6ff] hover:text-[#2563eb]'
                          }`}
                        >
                          <span>{item.name}</span>
                          <span className="text-xs opacity-70">▾</span>
                        </button>

                        <div className="ml-4 mt-1 border-l border-[#e5e7eb] pl-3 space-y-1">
                          {item.posts.map((post, postIndex) => {
                            const activePost = post === '炉前工';

                            return (
                              <button
                                key={postIndex}
                                type="button"
                                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all duration-200 ${
                                  activePost
                                    ? 'bg-[#eff6ff] text-[#2563eb] font-medium'
                                    : 'text-[#6b7280] hover:bg-[#f8fafc] hover:text-[#2563eb]'
                                }`}
                              >
                                {post}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧主体 */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* 列表区域 */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#e5e7eb] flex flex-col overflow-hidden flex-1">
            {/* 顶部搜索区域 */}
            <div className="p-5 border-b border-[#eef1f5] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-semibold">考试管理</div>
                  <div className="text-sm text-gray-500 mt-1">
                    当前组织：炼钢一车间
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 items-center w-full">
                <div className="flex bg-[#f3f6fb] rounded-xl p-1">
                  {['线上考试', '实操考试', '口试考试'].map(
                    (tab, idx) => {
                      const active = tab === activeTab;

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveTab(tab)}
                          className={`px-4 py-2 rounded-lg text-sm transition ${
                            active
                              ? 'bg-[#2563eb] text-white shadow-sm'
                              : 'text-gray-600 hover:text-[#2563eb]'
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    }
                  )}
                </div>

                <input
                  className="h-11 px-4 rounded-xl border border-[#dbe1ea] text-sm w-[220px] outline-none focus:border-[#2563eb]"
                  placeholder="考试名称"
                />

                <input
                  className="h-11 px-4 rounded-xl border border-[#dbe1ea] text-sm w-[180px] outline-none focus:border-[#2563eb]"
                  placeholder="创建人"
                />

                <input
                  className="h-11 px-4 rounded-xl border border-[#dbe1ea] text-sm w-[260px] outline-none focus:border-[#2563eb]"
                  placeholder="开始日期 ~ 结束日期"
                />

                <button
                  type="button"
                  className="h-11 px-5 rounded-xl bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition"
                >
                  查询
                </button>

                <button
                  type="button"
                  className="h-11 px-5 rounded-xl border border-[#dbe1ea] text-gray-600 hover:bg-gray-50 transition"
                >
                  重置
                </button>

                <button
                  type="button"
                  onClick={openCreateExam}
                  className="ml-auto h-11 px-5 rounded-xl bg-[#2563eb] text-white shadow-sm hover:bg-[#1d4ed8] transition"
                >
                  + 创建考试
                </button>
              </div>
            </div>

            {/* 表格 */}
            <div className="overflow-auto flex-1">
              <table className="w-full text-sm">
                <thead className="bg-[#f8fafc] sticky top-0 z-10">
                  <tr className="text-left text-[#374151] border-b border-[#e5e7eb]">
                    <th className="px-4 py-4">
                      <input type="checkbox" />
                    </th>

                    <th className="px-4 py-4">序号</th>
                    <th className="px-4 py-4">考试类型</th>
                    <th className="px-4 py-4">考试名称</th>
                    <th className="px-4 py-4">开始时间</th>
                    <th className="px-4 py-4">结束时间</th>
                    <th className="px-4 py-4">所属车间</th>
                    <th className="px-4 py-4">创建人</th>
                    <th className="px-4 py-4">创建时间</th>
                    <th className="px-4 py-4">操作</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredExamList.map((item, index) => {
                    const showScoreActions = item.type === '线上考试';

                    return (
                      <tr
                        key={item.id}
                        className="border-b border-[#eef1f5] hover:bg-[#f9fbff] transition"
                      >
                        <td className="px-4 py-5">
                          <input type="checkbox" />
                        </td>

                        <td className="px-4 py-5 text-gray-500">
                          {index + 1}
                        </td>

                        <td className="px-4 py-5">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${tagColor[item.type]}`}
                          >
                            {item.type}
                          </span>
                        </td>

                        <td className="px-4 py-5 font-medium text-[#111827] max-w-[280px]">
                          {item.name}
                        </td>

                        <td className="px-4 py-5 text-gray-500 whitespace-nowrap">
                          {item.startTime}
                        </td>

                        <td className="px-4 py-5 text-gray-500 whitespace-nowrap">
                          {item.endTime}
                        </td>

                        <td className="px-4 py-5 text-gray-600">
                          {item.workshop}
                        </td>

                        <td className="px-4 py-5 text-gray-600">
                          {item.creator}
                        </td>

                        <td className="px-4 py-5 text-gray-500 whitespace-nowrap">
                          {item.time}
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex items-center gap-4 text-[#2563eb] whitespace-nowrap">
                            {item.type === '线上考试' && (
                              <button
                                type="button"
                                className="hover:text-[#1d4ed8]"
                              >
                                编辑
                              </button>
                            )}

                            {item.type !== '线上考试' && (
                              <button
                                type="button"
                                onClick={() => openViewExam(item)}
                                className="hover:text-[#1d4ed8]"
                              >
                                查看
                              </button>
                            )}

                            <button
                              type="button"
                              className="hover:text-[#1d4ed8]"
                            >
                              复制
                            </button>

                            {item.type === '线上考试' && (
                              <button
                                type="button"
                                className="hover:text-[#1d4ed8]"
                              >
                                成绩查询
                              </button>
                            )}

                            {item.type === '线上考试' && (
                              <button
                                type="button"
                                className="hover:text-[#1d4ed8]"
                              >
                                成绩统计
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* 底部分页 */}
            <div className="px-5 py-4 border-t border-[#eef1f5] flex items-center justify-between bg-white">
              <div className="text-sm text-gray-500">
                共 54 条数据，当前显示 1 - 10 条
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="w-10 h-10 rounded-lg border border-[#dbe1ea] text-gray-500 hover:bg-gray-50"
                >
                  ←
                </button>

                {[1, 2, 3, 4].map((page) => {
                  const active = page === 1;

                  return (
                    <button
                      key={page}
                      type="button"
                      className={`w-10 h-10 rounded-lg text-sm ${
                        active
                          ? 'bg-[#2563eb] text-white'
                          : 'border border-[#dbe1ea] text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  type="button"
                  className="w-10 h-10 rounded-lg border border-[#dbe1ea] text-gray-500 hover:bg-gray-50"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
