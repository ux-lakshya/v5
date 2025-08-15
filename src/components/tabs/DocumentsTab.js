import React, { useState } from 'react';
import { Download, Upload, FileText, Calendar, AlertCircle, CheckCircle, Clock, File, Plus, Eye, X, Send, MessageSquare } from 'lucide-react';

const DocumentsTab = ({ restaurant }) => {
  const [uploadingFile, setUploadingFile] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showViewerModal, setShowViewerModal] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestForm, setRequestForm] = useState({
    documentType: 'bank-statement',
    memo: '',
    urgency: 'normal'
  });
  const [sendingRequest, setSendingRequest] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDaysUntilNext = (nextDate) => {
    const today = new Date();
    const next = new Date(nextDate);
    const diffTime = next - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusIcon = (nextDate) => {
    const daysUntil = getDaysUntilNext(nextDate);
    if (daysUntil < 0) {
      return <AlertCircle className="h-5 w-5 text-red-500" />;
    } else if (daysUntil <= 7) {
      return <Clock className="h-5 w-5 text-yellow-500" />;
    } else {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
  };

  const getStatusText = (nextDate) => {
    const daysUntil = getDaysUntilNext(nextDate);
    if (daysUntil < 0) {
      return `Overdue by ${Math.abs(daysUntil)} days`;
    } else if (daysUntil === 0) {
      return 'Due today';
    } else if (daysUntil === 1) {
      return 'Due tomorrow';
    } else if (daysUntil <= 7) {
      return `Due in ${daysUntil} days`;
    } else {
      return `Due in ${daysUntil} days`;
    }
  };

  const getStatusColor = (nextDate) => {
    const daysUntil = getDaysUntilNext(nextDate);
    if (daysUntil < 0) return 'text-red-600 bg-red-100';
    if (daysUntil <= 7) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getFileIcon = (filename) => {
    const extension = filename.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return <FileText className="h-5 w-5 text-red-500" />;
      case 'xlsx':
      case 'xls':
        return <FileText className="h-5 w-5 text-green-500" />;
      case 'doc':
      case 'docx':
        return <FileText className="h-5 w-5 text-blue-500" />;
      default:
        return <File className="h-5 w-5 text-gray-400" />;
    }
  };

  const getFileType = (filename) => {
    const extension = filename.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return 'PDF Document';
      case 'xlsx':
      case 'xls':
        return 'Spreadsheet';
      case 'doc':
      case 'docx':
        return 'Word Document';
      default:
        return 'Document';
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadingFile(file);
      // Simulate file upload
      setTimeout(() => {
        setUploadingFile(null);
        setShowUploadModal(false);
        alert('File uploaded successfully!');
      }, 2000);
    }
  };

  const handleDownload = (filename) => {
    // Simulate file download
    const link = document.createElement('a');
    link.href = '#';
    link.download = filename;
    link.click();
  };

  const handleViewDocument = (filename) => {
    setSelectedDocument(filename);
    setShowViewerModal(true);
  };

  const handleRequestDocument = () => {
    setSendingRequest(true);
    // Simulate sending request
    setTimeout(() => {
      setSendingRequest(false);
      setShowRequestModal(false);
      setRequestForm({
        documentType: 'bank-statement',
        memo: '',
        urgency: 'normal'
      });
      alert('Document request sent successfully to the client!');
    }, 2000);
  };

  const resetRequestForm = () => {
    setRequestForm({
      documentType: 'bank-statement',
      memo: '',
      urgency: 'normal'
    });
    setShowRequestModal(false);
  };

  const renderDocumentViewer = () => {
    if (!selectedDocument) return null;

    const extension = selectedDocument.split('.').pop()?.toLowerCase();
    
    return (
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            {getFileIcon(selectedDocument)}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{selectedDocument}</h3>
              <p className="text-sm text-gray-600">{getFileType(selectedDocument)}</p>
            </div>
          </div>
          <button
            onClick={() => setShowViewerModal(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {extension === 'pdf' && (
            <div className="bg-gray-100 p-8 text-center">
              <div className="max-w-md mx-auto">
                <FileText className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">PDF Document Preview</h4>
                <p className="text-gray-600 mb-4">
                  This is a simulated preview of the PDF document. In a real application, 
                  this would display the actual PDF content using a PDF viewer component.
                </p>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-left space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {(extension === 'xlsx' || extension === 'xls') && (
            <div className="bg-gray-100 p-8 text-center">
              <div className="max-w-md mx-auto">
                <FileText className="h-24 w-24 text-green-500 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">Spreadsheet Preview</h4>
                <p className="text-gray-600 mb-4">
                  This is a simulated preview of the spreadsheet. In a real application, 
                  this would display the actual spreadsheet data in a table format.
                </p>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="grid grid-cols-4 gap-2 text-sm">
                    <div className="bg-gray-200 p-2 font-medium">Date</div>
                    <div className="bg-gray-200 p-2 font-medium">Description</div>
                    <div className="bg-gray-200 p-2 font-medium">Amount</div>
                    <div className="bg-gray-200 p-2 font-medium">Balance</div>
                    <div className="p-2">01/15/2024</div>
                    <div className="p-2">Opening Balance</div>
                    <div className="p-2">$25,000.00</div>
                    <div className="p-2">$25,000.00</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {(extension === 'doc' || extension === 'docx') && (
            <div className="bg-gray-100 p-8 text-center">
              <div className="max-w-md mx-auto">
                <FileText className="h-24 w-24 text-blue-500 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">Word Document Preview</h4>
                <p className="text-gray-600 mb-4">
                  This is a simulated preview of the Word document. In a real application, 
                  this would display the actual document content in a readable format.
                </p>
                <div className="bg-white rounded-lg p-4 border border-gray-200 text-left">
                  <h5 className="font-bold text-lg mb-2">Business Plan</h5>
                  <p className="text-gray-700 mb-2">
                    This document outlines the strategic business plan for our restaurant...
                  </p>
                  <p className="text-gray-700 mb-2">
                    Key objectives include expanding our customer base and increasing revenue...
                  </p>
                </div>
              </div>
            </div>
          )}

          {!['pdf', 'xlsx', 'xls', 'doc', 'docx'].includes(extension) && (
            <div className="bg-gray-100 p-8 text-center">
              <div className="max-w-md mx-auto">
                <File className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">Document Preview</h4>
                <p className="text-gray-600">
                  Preview not available for this file type. Please download to view the document.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end space-x-3 mt-6">
          <button
            onClick={() => handleDownload(selectedDocument)}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Bank Statements */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <FileText className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Bank Statements</h3>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowRequestModal(true)}
              className="btn-secondary flex items-center space-x-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Request New</span>
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Upload New</span>
            </button>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              {getStatusIcon(restaurant.documents.bankStatements.nextExpected)}
              <div>
                <p className="font-medium text-gray-900">Next Statement Due</p>
                <p className="text-sm text-gray-600">
                  {formatDate(restaurant.documents.bankStatements.nextExpected)}
                </p>
              </div>
            </div>
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(restaurant.documents.bankStatements.nextExpected)}`}>
              {getStatusText(restaurant.documents.bankStatements.nextExpected)}
            </span>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900">Available Statements</h4>
            {restaurant.documents.bankStatements.files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getFileIcon(file)}
                  <span className="text-gray-900">{file}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleViewDocument(file)}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => handleDownload(file)}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                  <button className="btn-secondary flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>Version History</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tax Returns */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <FileText className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Tax Returns</h3>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowRequestModal(true)}
              className="btn-secondary flex items-center space-x-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Request New</span>
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Upload New</span>
            </button>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              {getStatusIcon(restaurant.documents.taxReturns.nextExpected)}
              <div>
                <p className="font-medium text-gray-900">Next Tax Return Due</p>
                <p className="text-sm text-gray-600">
                  {formatDate(restaurant.documents.taxReturns.nextExpected)}
                </p>
              </div>
            </div>
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(restaurant.documents.taxReturns.nextExpected)}`}>
              {getStatusText(restaurant.documents.taxReturns.nextExpected)}
            </span>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900">Available Tax Returns</h4>
            {restaurant.documents.taxReturns.files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getFileIcon(file)}
                  <span className="text-gray-900">{file}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleViewDocument(file)}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => handleDownload(file)}
                    className="btn-secondary flex items-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                  <button className="btn-secondary flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>Version History</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Other Documents */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <FileText className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-semibold text-gray-900">Other Documents</h3>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowRequestModal(true)}
              className="btn-secondary flex items-center space-x-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Request New</span>
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Upload New</span>
            </button>
          </div>
        </div>
        
        <div className="space-y-2">
          {restaurant.documents.other.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center space-x-3">
                {getFileIcon(file)}
                <span className="text-gray-900">{file}</span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleViewDocument(file)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Eye className="h-4 w-4" />
                  <span>View</span>
                </button>
                <button
                  onClick={() => handleDownload(file)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
                <button className="btn-secondary flex items-center space-x-2">
                  <Upload className="h-4 w-4" />
                  <span>Replace</span>
                </button>
                <button className="btn-secondary flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Version History</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Document</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                  <option value="bank-statement">Bank Statement</option>
                  <option value="tax-return">Tax Return</option>
                  <option value="other">Other Document</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File</label>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  accept=".pdf,.doc,.docx,.xls,.xlsx"
                />
              </div>
              
              {uploadingFile && (
                <div className="flex items-center space-x-2 text-blue-600">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span>Uploading {uploadingFile.name}...</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowUploadModal(false)}
                className="btn-secondary"
                disabled={uploadingFile}
              >
                Cancel
              </button>
              <button
                onClick={() => setShowUploadModal(false)}
                className="btn-primary"
                disabled={uploadingFile}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Request Document Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Request Document from Client</h3>
              <button
                onClick={resetRequestForm}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                <select 
                  value={requestForm.documentType}
                  onChange={(e) => setRequestForm({...requestForm, documentType: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="bank-statement">Bank Statement</option>
                  <option value="tax-return">Tax Return</option>
                  <option value="financial-statement">Financial Statement</option>
                  <option value="business-plan">Business Plan</option>
                  <option value="insurance-certificate">Insurance Certificate</option>
                  <option value="equipment-invoice">Equipment Invoice</option>
                  <option value="other">Other Document</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level</label>
                <select 
                  value={requestForm.urgency}
                  onChange={(e) => setRequestForm({...requestForm, urgency: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="low">Low Priority</option>
                  <option value="normal">Normal Priority</option>
                  <option value="high">High Priority</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Memo/Reason for Request</label>
                <textarea
                  value={requestForm.memo}
                  onChange={(e) => setRequestForm({...requestForm, memo: e.target.value})}
                  placeholder="Please provide a brief explanation of why this document is needed..."
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium">Request will be sent to:</p>
                    <p className="text-blue-700">{restaurant.owner.name} ({restaurant.owner.email})</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={resetRequestForm}
                className="btn-secondary"
                disabled={sendingRequest}
              >
                Cancel
              </button>
              <button
                onClick={handleRequestDocument}
                className="btn-primary flex items-center space-x-2"
                disabled={sendingRequest || !requestForm.memo.trim()}
              >
                {sendingRequest ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Request</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document Viewer Modal */}
      {showViewerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          {renderDocumentViewer()}
        </div>
      )}
    </div>
  );
};

export default DocumentsTab;

